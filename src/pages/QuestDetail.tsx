import { Button, Card, Icon, Input } from "@stellar/design-system"
import React from "react"
import { useParams } from "react-router-dom"
import { useWallet } from "../hooks/useWallet"

const QuestDetail: React.FC = () => {
	const { id } = useParams()
	const { address } = useWallet()

	// TODO: load quest from questboard.get_quest({ quest_id: BigInt(id!) })
	// TODO: load submissions from questboard.submission_count + questboard.get_submission

	const handleSubmit = async (formData: FormData) => {
		// TODO: call questboard.submit({ submitter: address, quest_id: BigInt(id!), proof_url })
		console.log("TODO: submit proof", formData.get("proof_url"))
	}

	return (
		<div style={{ maxWidth: 720, margin: "2rem auto" }}>
			{/* Quest header */}
			<Card>
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "flex-start",
					}}
				>
					<div>
						<span
							style={{
								fontSize: "0.75rem",
								fontWeight: 600,
								color: "var(--sds-clr-lilac-11)",
							}}
						>
							Design
						</span>
						<h2 style={{ margin: "0.5rem 0" }}>Quest #{id}</h2>
						<p style={{ color: "var(--sds-clr-gray-08)" }}>
							{/* TODO: quest.description */}
							Quest description loads here from the Soroban contract.
						</p>
					</div>
					<div style={{ textAlign: "right" }}>
						<div
							style={{
								fontSize: "1.5rem",
								fontWeight: 700,
								color: "var(--sds-clr-green-10)",
							}}
						>
							10 XLM
						</div>
						<div
							style={{ fontSize: "0.8rem", color: "var(--sds-clr-gray-08)" }}
						>
							per winner
						</div>
					</div>
				</div>

				<div
					style={{
						display: "flex",
						gap: "1.5rem",
						marginTop: "1rem",
						fontSize: "0.85rem",
						color: "var(--sds-clr-gray-08)",
					}}
				>
					<span>
						<Icon.Users01 size="sm" /> 1 winner
					</span>
					<span>
						<Icon.ClockFastForward size="sm" /> 3 days left
					</span>
					<span>
						<Icon.File06 size="sm" /> 0 submissions
					</span>
				</div>
			</Card>

			{/* Submit proof */}
			{address ? (
				<Card>
					<h3>
						<Icon.Send03 size="md" /> Submit Your Work
					</h3>
					<p style={{ color: "var(--sds-clr-gray-08)" }}>
						Paste a link to your deliverable — Google Drive, GitHub, Figma,
						Imgur, etc.
					</p>
					<form
						action={handleSubmit}
						style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}
					>
						<div style={{ flex: 1 }}>
							<Input
								id="proof_url"
								label=""
								placeholder="https://your-proof-link.com"
								fieldSize="md"
							/>
						</div>
						<Button type="submit" variant="primary" size="md">
							Submit
						</Button>
					</form>
				</Card>
			) : (
				<Card>
					<Icon.Lock01 size="lg" />
					<p>Connect your wallet to submit proof.</p>
				</Card>
			)}

			{/* Submissions list (visible to creator) */}
			<Card>
				<h3>
					<Icon.List size="md" /> Submissions
				</h3>
				<p style={{ color: "var(--sds-clr-gray-08)" }}>
					{/* TODO: map over submissions loaded from contract */}
					No submissions yet.
				</p>
			</Card>
		</div>
	)
}

export default QuestDetail
