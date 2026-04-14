<div align="center">

# QuestBoard

**Onchain bounty platform on Stellar — post quests, complete tasks, earn XLM.**

[![Stellar](https://img.shields.io/badge/Stellar-Soroban-7C68EE)](https://stellar.org/)
[![Scaffold Stellar](https://img.shields.io/badge/Built%20with-Scaffold%20Stellar-00B4D8)](https://scaffoldstellar.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

</div>

---

## What is QuestBoard?

QuestBoard is a gamified bounty platform where anyone can post a quest with a
locked XLM reward — designers, developers, marketers, and creators complete the
task and get paid automatically by smart contract on Stellar.

No trust required. Funds are locked in a Soroban contract. When the creator
approves a submission, XLM transfers to the hunter in seconds.

---

## How It Works

```
Creator posts quest → locks XLM reward in contract
Hunter submits proof → smart contract stores submission
Creator approves    → contract pays hunter instantly
Hunter's reputation → incremented onchain
```

---

## Quest Categories

| Category      | Examples                                    |
| ------------- | ------------------------------------------- |
| **Design**    | Logo, UI mockups, brand assets              |
| **Dev**       | Bug fixes, open source PRs, contract tests  |
| **Marketing** | Twitter threads, product reviews, referrals |
| **Content**   | Blog posts, tutorials, explainer videos     |
| **Referral**  | Invite users, grow communities              |

---

## Tech Stack

| Layer              | Technology                                                       |
| ------------------ | ---------------------------------------------------------------- |
| **Smart contract** | Soroban (Rust) — quest lifecycle, XLM escrow, onchain reputation |
| **Frontend**       | React + TypeScript via Scaffold Stellar                          |
| **Wallet**         | Any Stellar wallet (Freighter, xBull, Lobstr)                    |
| **Payments**       | Native XLM via Stellar token interface                           |

---

## Contract Functions

| Function                                                                   | Who     | What it does                                 |
| -------------------------------------------------------------------------- | ------- | -------------------------------------------- |
| `create_quest(creator, title, description, reward, max_winners, deadline)` | Creator | Locks `reward × max_winners` XLM in contract |
| `submit(submitter, quest_id, proof_url)`                                   | Hunter  | Stores proof link, returns submission ID     |
| `approve(creator, quest_id, sub_id)`                                       | Creator | Pays hunter, increments reputation           |
| `reject(creator, quest_id, sub_id)`                                        | Creator | Marks submission rejected                    |
| `cancel_quest(creator, quest_id)`                                          | Creator | Refunds unspent XLM                          |
| `get_quest(quest_id)`                                                      | Anyone  | Returns full quest struct                    |
| `get_reputation(user)`                                                     | Anyone  | Returns completed quest count                |

---

## Project Structure

```
QuestBoard/
├── contracts/
│   └── questboard/          Soroban escrow + reputation contract
│       └── src/
│           ├── lib.rs        Contract logic
│           ├── error.rs      Custom error types
│           ├── xlm.rs        XLM token client
│           └── test.rs       Unit tests
├── src/
│   ├── pages/
│   │   ├── Home.tsx          Quest feed
│   │   ├── CreateQuest.tsx   Post a new quest
│   │   ├── QuestDetail.tsx   Quest view + submit proof
│   │   └── Leaderboard.tsx   Top hunters by reputation
│   ├── providers/
│   │   └── WalletProvider.tsx   Stellar wallet state
│   ├── hooks/
│   │   └── useWallet.ts      Wallet hook
│   └── contracts/
│       └── questboard.ts     Auto-generated contract client
└── environments.toml         Network config (local / staging / production)
```

---

## Getting Started

### Prerequisites

- [Stellar CLI](https://developers.stellar.org/docs/tools/cli/install-cli) with
  `stellar scaffold`
- Node.js 20+
- Docker (for local Stellar network)

### Run locally

```bash
git clone https://github.com/QuestBoard-app/questboard.git
cd questboard
npm start
```

`npm start` will:

1. Spin up a local Stellar network
2. Compile and deploy the `questboard` Soroban contract
3. Generate a TypeScript client in `src/contracts/`
4. Start the Vite dev server at `http://localhost:5173`

---

## Roadmap

- [x] Soroban quest contract (create, submit, approve, reject, cancel)
- [x] Onchain reputation counter
- [x] React frontend scaffold with wallet connect
- [x] Quest feed, detail, create, and leaderboard pages
- [ ] Wire frontend to live contract (replace TODO stubs)
- [ ] Quest indexer — iterate IDs to load all quests
- [ ] Submission list in quest detail view
- [ ] USDC support (multi-token rewards)
- [ ] Quest category filters
- [ ] Reputation badges (NFT milestones)
- [ ] Testnet deployment
- [ ] Mainnet deployment

---

## Contributing

QuestBoard is open source. Issues are tagged `good first issue`, `help wanted`,
and `bounty`. Contributors are welcome at all levels.

---

## License

MIT
