#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Env, String};

fn setup() -> (Env, QuestBoardClient<'static>, Address) {
    let env = Env::default();
    env.mock_all_auths();

    let admin = Address::generate(&env);
    let contract_id = env.register(QuestBoard, (&admin,));
    let client = QuestBoardClient::new(&env, &contract_id);

    (env, client, admin)
}

#[test]
fn test_create_and_submit_and_approve() {
    let (env, client, admin) = setup();

    let creator = Address::generate(&env);
    let hunter = Address::generate(&env);

    // Fund creator
    xlm::stellar_asset_client(&env).mint(&creator, &xlm::to_stroops(100));

    let title = String::from_str(&env, "Design our logo");
    let description = String::from_str(&env, "Create a 512x512 PNG logo for QuestBoard");
    let reward = xlm::to_stroops(10);
    let deadline = env.ledger().timestamp() + 86400; // 1 day

    // Create quest
    let quest_id = client
        .create_quest(&creator, &title, &description, &reward, &1u32, &deadline)
        .unwrap();
    assert_eq!(quest_id, 0);

    let quest = client.get_quest(&quest_id).unwrap();
    assert_eq!(quest.winner_count, 0);

    // Submit
    let proof = String::from_str(&env, "https://imgur.com/my-logo.png");
    let sub_id = client.submit(&hunter, &quest_id, &proof).unwrap();
    assert_eq!(sub_id, 0);

    // Approve
    client.approve(&creator, &quest_id, &sub_id).unwrap();

    let quest = client.get_quest(&quest_id).unwrap();
    assert_eq!(quest.winner_count, 1);
    assert!(matches!(quest.status, QuestStatus::Closed));

    let rep = client.get_reputation(&hunter);
    assert_eq!(rep, 1);
}

#[test]
fn test_cancel_quest_refunds_creator() {
    let (env, client, _admin) = setup();

    let creator = Address::generate(&env);
    xlm::stellar_asset_client(&env).mint(&creator, &xlm::to_stroops(50));

    let balance_before = xlm::token_client(&env).balance(&creator);

    let quest_id = client
        .create_quest(
            &creator,
            &String::from_str(&env, "Test Quest"),
            &String::from_str(&env, "Description"),
            &xlm::to_stroops(10),
            &2u32,
            &(env.ledger().timestamp() + 86400),
        )
        .unwrap();

    client.cancel_quest(&creator, &quest_id).unwrap();

    let balance_after = xlm::token_client(&env).balance(&creator);
    assert_eq!(balance_before, balance_after);
}

#[test]
fn test_reject_submission() {
    let (env, client, _admin) = setup();

    let creator = Address::generate(&env);
    let hunter = Address::generate(&env);
    xlm::stellar_asset_client(&env).mint(&creator, &xlm::to_stroops(10));

    let quest_id = client
        .create_quest(
            &creator,
            &String::from_str(&env, "Quest"),
            &String::from_str(&env, "Desc"),
            &xlm::to_stroops(10),
            &1u32,
            &(env.ledger().timestamp() + 86400),
        )
        .unwrap();

    let sub_id = client
        .submit(&hunter, &quest_id, &String::from_str(&env, "https://proof.com"))
        .unwrap();

    client.reject(&creator, &quest_id, &sub_id).unwrap();

    let sub = client.get_submission(&quest_id, &sub_id).unwrap();
    assert!(matches!(sub.status, SubStatus::Rejected));
}
