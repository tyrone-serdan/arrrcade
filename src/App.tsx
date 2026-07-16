import { useState } from "react";
import { Sidebar } from "./components/layout/SideBar/Sidebar";
import { TopBar } from "./components/layout/TopBar/TopBar";
import { GAMES } from "./data/mock-games";

function App() {
	const [selectedId, setSelectedId] = useState<number | 1>(1);
	const selectedGame = GAMES.find((g) => g.id === selectedId);

	return (
		<div className="grid grid-cols-[175px_1fr] h-screen bg-surface">
			<div>
				<Sidebar games={GAMES} selectedId={selectedId} onSelect={setSelectedId}></Sidebar>
			</div>
			<TopBar selectedGame={selectedGame} />
		</div>
	);
}

export default App;
