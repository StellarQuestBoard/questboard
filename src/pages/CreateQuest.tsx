import { Button, Card, Icon, Input, Textarea } from "@stellar/design-system"
import React from "react"
import { useWallet } from "../hooks/useWallet"

const CreateQuest: React.FC = () => {
	const { address } = useWallet()

	if (!address) {
		return (
			<Card>
				<Icon.Lock01 size="lg" />
				<p>Connect your wallet to post a quest.</p>
			</Card>
		)
	}

	const handleSubmit = async (formData: FormData) => {
		// TODO: call questboard.create_quest() with form values
		// const title = formData.get("title") as string
		// const description = formData.get("description") as string
		// const reward = Number(formData.get("reward")) * 10_000_000 // XLM to stroops
		// const maxWinners = Number(formData.get("max_winners"))
		// const deadline = Math.floor(new Date(formData.get("deadline") as string).getTime() / 1000)
		// const tx = await questboard.create_quest({ creator: address, title, description, reward, max_winners: maxWinners, deadline }, { publicKey: address })
		// const { result } = await tx.signAndSend({ signTransaction })
		console.log("TODO: create quest", Object.fromEntries(formData))
	}

	return (
		<div style={{ maxWidth: 600, margin: "2rem auto" }}>
			<h1>Post a Quest</h1>
			<p style={{ color: "var(--sds-clr-gray-08)", marginBottom: "2rem" }}>
				Describe the task, set an XLM reward, and lock it in the contract.
				Hunters complete the work — you approve and they get paid instantly.
			</p>

			<Card>
				<form
					action={handleSubmit}
					style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
				>
					<Input
						id="title"
						label="Quest Title"
						placeholder="e.g. Design our logo"
						fieldSize="md"
					/>

					<Textarea
						id="description"
						label="Description"
						placeholder="What does the hunter need to do? What counts as valid proof?"
						rows={4}
					/>

					<div
						style={{
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "1rem",
						}}
					>
						<Input
							id="reward"
							label="Reward per winner (XLM)"
							placeholder="e.g. 10"
							fieldSize="md"
						/>
						<Input
							id="max_winners"
							label="Max winners"
							placeholder="e.g. 1"
							fieldSize="md"
						/>
					</div>

					<Input
						id="category"
						label="Category"
						placeholder="Design / Dev / Marketing / Content / Referral"
						fieldSize="md"
					/>

					<Input
						id="deadline"
						label="Deadline"
						placeholder="YYYY-MM-DD"
						fieldSize="md"
					/>

					<Button type="submit" variant="primary" size="lg">
						<Icon.Lock01 size="md" />
						Lock Reward & Post Quest
					</Button>
				</form>
			</Card>
		</div>
	)
}

export default CreateQuest
