#[soroban_sdk::contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum Error {
    QuestNotFound = 1,
    QuestNotOpen = 2,
    DeadlinePassed = 3,
    SubmissionNotFound = 4,
    AlreadyReviewed = 5,
    MaxWinnersReached = 6,
    CreatorCannotSubmit = 7,
    OnlyCreatorCanReview = 8,
    OnlyCreatorCanCancel = 9,
    InvalidReward = 10,
    InvalidMaxWinners = 11,
    FailedToTransfer = 12,
}
