#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String};

mod error;
mod xlm;

use error::Error;

// ─── Storage Keys ─────────────────────────────────────────────────────────────

#[contracttype]
pub enum DataKey {
    Admin,
    Quest(u64),
    Submission(u64, u64), // (quest_id, sub_id)
    NextQuestId,
    NextSubId(u64),
    Reputation(Address),
}

// ─── Types ────────────────────────────────────────────────────────────────────

#[contracttype]
#[derive(Clone)]
pub enum QuestStatus {
    Open,
    Closed,
    Cancelled,
}

#[contracttype]
#[derive(Clone)]
pub enum SubStatus {
    Pending,
    Approved,
    Rejected,
}

#[contracttype]
#[derive(Clone)]
pub struct Quest {
    pub id: u64,
    pub creator: Address,
    pub title: String,
    pub description: String,
    pub reward: i128,     // per winner in stroops
    pub deadline: u64,   // unix timestamp
    pub max_winners: u32,
    pub winner_count: u32,
    pub sub_count: u64,
    pub status: QuestStatus,
}

#[contracttype]
#[derive(Clone)]
pub struct Submission {
    pub id: u64,
    pub quest_id: u64,
    pub submitter: Address,
    pub proof_url: String,
    pub status: SubStatus,
}

// ─── Contract ─────────────────────────────────────────────────────────────────

#[contract]
pub struct QuestBoard;

#[contractimpl]
impl QuestBoard {

    /// Deploy: set admin and initialize XLM.
    pub fn __constructor(env: &Env, admin: Address) {
        admin.require_auth();
        xlm::register(env, &admin);
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::NextQuestId, &0u64);
    }

    // ── Create Quest ──────────────────────────────────────────────────────────

    /// Creator locks (reward × max_winners) XLM. Returns the new quest ID.
    pub fn create_quest(
        env: &Env,
        creator: Address,
        title: String,
        description: String,
        reward: i128,
        max_winners: u32,
        deadline: u64,
    ) -> Result<u64, Error> {
        creator.require_auth();

        if reward <= 0 {
            return Err(Error::InvalidReward);
        }
        if max_winners == 0 {
            return Err(Error::InvalidMaxWinners);
        }

        let total = reward * max_winners as i128;
        xlm::token_client(env)
            .try_transfer(&creator, &env.current_contract_address(), &total)
            .map_err(|_| Error::FailedToTransfer)?;

        let id: u64 = env
            .storage()
            .instance()
            .get(&DataKey::NextQuestId)
            .unwrap_or(0);

        let quest = Quest {
            id,
            creator,
            title,
            description,
            reward,
            deadline,
            max_winners,
            winner_count: 0,
            sub_count: 0,
            status: QuestStatus::Open,
        };

        env.storage().persistent().set(&DataKey::Quest(id), &quest);
        env.storage().instance().set(&DataKey::NextQuestId, &(id + 1));
        env.storage().instance().set(&DataKey::NextSubId(id), &0u64);

        Ok(id)
    }

    // ── Submit ────────────────────────────────────────────────────────────────

    /// Hunter submits a proof URL for an open quest. Returns the submission ID.
    pub fn submit(
        env: &Env,
        submitter: Address,
        quest_id: u64,
        proof_url: String,
    ) -> Result<u64, Error> {
        submitter.require_auth();

        let mut quest: Quest = env
            .storage()
            .persistent()
            .get(&DataKey::Quest(quest_id))
            .ok_or(Error::QuestNotFound)?;

        if !matches!(quest.status, QuestStatus::Open) {
            return Err(Error::QuestNotOpen);
        }
        if env.ledger().timestamp() > quest.deadline {
            return Err(Error::DeadlinePassed);
        }
        if quest.creator == submitter {
            return Err(Error::CreatorCannotSubmit);
        }

        let sub_id: u64 = env
            .storage()
            .instance()
            .get(&DataKey::NextSubId(quest_id))
            .unwrap_or(0);

        let submission = Submission {
            id: sub_id,
            quest_id,
            submitter,
            proof_url,
            status: SubStatus::Pending,
        };

        env.storage()
            .persistent()
            .set(&DataKey::Submission(quest_id, sub_id), &submission);
        env.storage()
            .instance()
            .set(&DataKey::NextSubId(quest_id), &(sub_id + 1));

        quest.sub_count += 1;
        env.storage().persistent().set(&DataKey::Quest(quest_id), &quest);

        Ok(sub_id)
    }

    // ── Approve ───────────────────────────────────────────────────────────────

    /// Creator approves a submission — XLM transfers to hunter, reputation +1.
    pub fn approve(
        env: &Env,
        creator: Address,
        quest_id: u64,
        sub_id: u64,
    ) -> Result<(), Error> {
        creator.require_auth();

        let mut quest: Quest = env
            .storage()
            .persistent()
            .get(&DataKey::Quest(quest_id))
            .ok_or(Error::QuestNotFound)?;

        if quest.creator != creator {
            return Err(Error::OnlyCreatorCanReview);
        }
        if quest.winner_count >= quest.max_winners {
            return Err(Error::MaxWinnersReached);
        }

        let mut submission: Submission = env
            .storage()
            .persistent()
            .get(&DataKey::Submission(quest_id, sub_id))
            .ok_or(Error::SubmissionNotFound)?;

        if !matches!(submission.status, SubStatus::Pending) {
            return Err(Error::AlreadyReviewed);
        }

        xlm::token_client(env)
            .try_transfer(
                &env.current_contract_address(),
                &submission.submitter,
                &quest.reward,
            )
            .map_err(|_| Error::FailedToTransfer)?;

        submission.status = SubStatus::Approved;
        env.storage()
            .persistent()
            .set(&DataKey::Submission(quest_id, sub_id), &submission);

        quest.winner_count += 1;
        if quest.winner_count >= quest.max_winners {
            quest.status = QuestStatus::Closed;
        }
        env.storage().persistent().set(&DataKey::Quest(quest_id), &quest);

        let rep: u64 = env
            .storage()
            .persistent()
            .get(&DataKey::Reputation(submission.submitter.clone()))
            .unwrap_or(0);
        env.storage()
            .persistent()
            .set(&DataKey::Reputation(submission.submitter), &(rep + 1));

        Ok(())
    }

    // ── Reject ────────────────────────────────────────────────────────────────

    /// Creator rejects a submission — no funds move.
    pub fn reject(
        env: &Env,
        creator: Address,
        quest_id: u64,
        sub_id: u64,
    ) -> Result<(), Error> {
        creator.require_auth();

        let quest: Quest = env
            .storage()
            .persistent()
            .get(&DataKey::Quest(quest_id))
            .ok_or(Error::QuestNotFound)?;

        if quest.creator != creator {
            return Err(Error::OnlyCreatorCanReview);
        }

        let mut submission: Submission = env
            .storage()
            .persistent()
            .get(&DataKey::Submission(quest_id, sub_id))
            .ok_or(Error::SubmissionNotFound)?;

        if !matches!(submission.status, SubStatus::Pending) {
            return Err(Error::AlreadyReviewed);
        }

        submission.status = SubStatus::Rejected;
        env.storage()
            .persistent()
            .set(&DataKey::Submission(quest_id, sub_id), &submission);

        Ok(())
    }

    // ── Cancel Quest ──────────────────────────────────────────────────────────

    /// Creator cancels an open quest — unspent XLM refunded.
    pub fn cancel_quest(env: &Env, creator: Address, quest_id: u64) -> Result<(), Error> {
        creator.require_auth();

        let mut quest: Quest = env
            .storage()
            .persistent()
            .get(&DataKey::Quest(quest_id))
            .ok_or(Error::QuestNotFound)?;

        if quest.creator != creator {
            return Err(Error::OnlyCreatorCanCancel);
        }
        if !matches!(quest.status, QuestStatus::Open) {
            return Err(Error::QuestNotOpen);
        }

        let remaining = quest.reward * (quest.max_winners - quest.winner_count) as i128;
        xlm::token_client(env)
            .try_transfer(&env.current_contract_address(), &creator, &remaining)
            .map_err(|_| Error::FailedToTransfer)?;

        quest.status = QuestStatus::Cancelled;
        env.storage().persistent().set(&DataKey::Quest(quest_id), &quest);

        Ok(())
    }

    // ── Read ──────────────────────────────────────────────────────────────────

    pub fn get_quest(env: &Env, quest_id: u64) -> Option<Quest> {
        env.storage().persistent().get(&DataKey::Quest(quest_id))
    }

    pub fn get_submission(env: &Env, quest_id: u64, sub_id: u64) -> Option<Submission> {
        env.storage()
            .persistent()
            .get(&DataKey::Submission(quest_id, sub_id))
    }

    pub fn get_reputation(env: &Env, user: Address) -> u64 {
        env.storage()
            .persistent()
            .get(&DataKey::Reputation(user))
            .unwrap_or(0)
    }

    pub fn quest_count(env: &Env) -> u64 {
        env.storage()
            .instance()
            .get(&DataKey::NextQuestId)
            .unwrap_or(0)
    }

    pub fn submission_count(env: &Env, quest_id: u64) -> u64 {
        env.storage()
            .instance()
            .get(&DataKey::NextSubId(quest_id))
            .unwrap_or(0)
    }

    pub fn admin(env: &Env) -> Option<Address> {
        env.storage().instance().get(&DataKey::Admin)
    }
}

mod test;
