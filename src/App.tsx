import { Button, Icon, Layout } from "@stellar/design-system"
import { Routes, Route, Outlet, NavLink } from "react-router-dom"
import styles from "./App.module.css"
import ConnectAccount from "./components/ConnectAccount"
import CreateQuest from "./pages/CreateQuest"
import Home from "./pages/Home"
import Leaderboard from "./pages/Leaderboard"
import QuestDetail from "./pages/QuestDetail"

function App() {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route path="/" element={<Home />} />
				<Route path="/create" element={<CreateQuest />} />
				<Route path="/quest/:id" element={<QuestDetail />} />
				<Route path="/leaderboard" element={<Leaderboard />} />
			</Route>
		</Routes>
	)
}

const AppLayout: React.FC = () => (
	<div className={styles.AppLayout}>
		<Layout.Header
			projectId="QuestBoard"
			projectTitle="QuestBoard"
			hasThemeSwitch={true}
			contentCenter={
				<>
					<NavLink to="/leaderboard">
						{({ isActive }) => (
							<Button variant="tertiary" size="md" disabled={isActive}>
								<Icon.Trophy size="md" />
								Leaderboard
							</Button>
						)}
					</NavLink>
					<NavLink to="/create">
						{({ isActive }) => (
							<Button variant="secondary" size="md" disabled={isActive}>
								<Icon.Plus size="md" />
								Post Quest
							</Button>
						)}
					</NavLink>
				</>
			}
			contentRight={<ConnectAccount />}
		/>

		<main>
			<Layout.Content>
				<Layout.Inset>
					<Outlet />
				</Layout.Inset>
			</Layout.Content>
		</main>

		<Layout.Footer>
			<nav>
				<a
					href="https://github.com/QuestBoard-app/questboard"
					className="Link Link--secondary"
					target="_blank"
				>
					<Icon.GitPullRequest size="sm" /> GitHub
				</a>
				<a
					href="https://developers.stellar.org/docs/tools/scaffold-stellar"
					className="Link Link--secondary"
					target="_blank"
				>
					<Icon.BookOpen01 size="sm" /> Stellar Docs
				</a>
			</nav>
		</Layout.Footer>
	</div>
)

export default App
