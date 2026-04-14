import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import styles from "./Home.module.css"

const CATEGORIES = ["All", "Design", "Dev", "Marketing", "Content", "Referral"]

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div className={styles.Hero}>
			<h1>Complete quests. Earn XLM.</h1>
			<p>
				QuestBoard is an onchain bounty platform built on Stellar. Creators post
				tasks with locked XLM rewards — hunters complete them and get paid
				instantly by smart contract.
			</p>
			<div className={styles.HeroCta}>
				<Link to="/create">
					<Button variant="primary" size="lg">
						<Icon.Plus size="md" />
						Post a Quest
					</Button>
				</Link>
				<Link to="/leaderboard">
					<Button variant="secondary" size="lg">
						<Icon.Trophy size="md" />
						Leaderboard
					</Button>
				</Link>
			</div>
		</div>

		<div className={styles.Categories}>
			{CATEGORIES.map((cat) => (
				<Button key={cat} variant="tertiary" size="sm">
					{cat}
				</Button>
			))}
		</div>

		<div className={styles.QuestGrid}>
			{/* TODO: replace with live quests loaded from the questboard contract */}
			<Card>
				<div className={styles.QuestCard}>
					<div className={styles.QuestMeta}>
						<span className={styles.Category}>Design</span>
						<span className={styles.Reward}>
							<Icon.CurrencyDollar size="sm" /> 10 XLM
						</span>
					</div>
					<h3>Design the QuestBoard logo</h3>
					<p>Create a 512×512 PNG logo. Submit a link to your design file.</p>
					<div className={styles.QuestFooter}>
						<span className={styles.Stat}>
							<Icon.Users01 size="sm" /> 1 winner
						</span>
						<span className={styles.Stat}>
							<Icon.ClockFastForward size="sm" /> 3 days left
						</span>
						<Link to="/quest/0">
							<Button variant="primary" size="sm">
								View Quest
							</Button>
						</Link>
					</div>
				</div>
			</Card>

			<Card>
				<div className={styles.QuestCard}>
					<div className={styles.QuestMeta}>
						<span className={styles.Category}>Dev</span>
						<span className={styles.Reward}>
							<Icon.CurrencyDollar size="sm" /> 50 XLM
						</span>
					</div>
					<h3>Write unit tests for the Soroban contract</h3>
					<p>
						Add full coverage tests using soroban-sdk testutils. PR to GitHub.
					</p>
					<div className={styles.QuestFooter}>
						<span className={styles.Stat}>
							<Icon.Users01 size="sm" /> 1 winner
						</span>
						<span className={styles.Stat}>
							<Icon.ClockFastForward size="sm" /> 7 days left
						</span>
						<Link to="/quest/1">
							<Button variant="primary" size="sm">
								View Quest
							</Button>
						</Link>
					</div>
				</div>
			</Card>

			<Card>
				<div className={styles.QuestCard}>
					<div className={styles.QuestMeta}>
						<span className={styles.Category}>Marketing</span>
						<span className={styles.Reward}>
							<Icon.CurrencyDollar size="sm" /> 5 XLM
						</span>
					</div>
					<h3>Write a Twitter thread about QuestBoard</h3>
					<p>
						Explain what QuestBoard is in 5 tweets. Tag @questboard. 5 winners.
					</p>
					<div className={styles.QuestFooter}>
						<span className={styles.Stat}>
							<Icon.Users01 size="sm" /> 5 winners
						</span>
						<span className={styles.Stat}>
							<Icon.ClockFastForward size="sm" /> 5 days left
						</span>
						<Link to="/quest/2">
							<Button variant="primary" size="sm">
								View Quest
							</Button>
						</Link>
					</div>
				</div>
			</Card>
		</div>
	</div>
)

export default Home
