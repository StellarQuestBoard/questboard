import { Card, Icon } from "@stellar/design-system"
import React from "react"
import { useWallet } from "../hooks/useWallet"

const Leaderboard: React.FC = () => {
	const { address } = useWallet()

	// TODO: load top hunters by querying reputation from the contract
	// Use questboard.get_reputation({ user }) for each known address
	// Or index events off-chain for a full leaderboard

	return (
		<div style={{ maxWidth: 720, margin: "2rem auto" }}>
			<h1>
				<Icon.Trophy size="lg" /> Leaderboard
			</h1>
			<p style={{ color: "var(--sds-clr-gray-08)", marginBottom: "2rem" }}>
				Top hunters ranked by completed quests. Reputation is stored onchain.
			</p>

			{address && (
				<Card>
					<strong>Your wallet:</strong>{" "}
					<code style={{ fontSize: "0.85rem" }}>{address}</code>
					<br />
					<strong>Your reputation:</strong>{" "}
					{/* TODO: questboard.get_reputation({ user: address }) */}
					<span style={{ color: "var(--sds-clr-green-10)", fontWeight: 700 }}>
						0 completed quests
					</span>
				</Card>
			)}

			<Card>
				<table style={{ width: "100%", borderCollapse: "collapse" }}>
					<thead>
						<tr
							style={{
								borderBottom: "1px solid var(--sds-clr-gray-04)",
								textAlign: "left",
							}}
						>
							<th style={{ padding: "0.75rem 0.5rem", width: 40 }}>#</th>
							<th style={{ padding: "0.75rem 0.5rem" }}>Hunter</th>
							<th style={{ padding: "0.75rem 0.5rem", textAlign: "right" }}>
								Quests
							</th>
							<th style={{ padding: "0.75rem 0.5rem", textAlign: "right" }}>
								Earned
							</th>
						</tr>
					</thead>
					<tbody>
						{/* TODO: map over leaderboard data */}
						<tr>
							<td
								colSpan={4}
								style={{
									padding: "2rem",
									textAlign: "center",
									color: "var(--sds-clr-gray-08)",
								}}
							>
								No hunters yet. Complete the first quest!
							</td>
						</tr>
					</tbody>
				</table>
			</Card>
		</div>
	)
}

export default Leaderboard
