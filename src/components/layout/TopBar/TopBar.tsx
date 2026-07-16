import { GameDetails } from "./GameDetails";
import { PlayButton } from "./PlayButton";
import { HeroBackground } from "./HeroBackground";
import { Game } from "../../../types/game";

interface TopBarProps {
	selectedGame: Game;
}

export function TopBar({ selectedGame }: TopBarProps) {
	return (
		<main className="grid grid-cols-[1fr_2fr] gap-4 h-63.5">
			<div className="flex flex-col h-full text-left p-3.5">
				<GameDetails game={selectedGame} />
				<PlayButton />
			</div>
			<HeroBackground heroBg={selectedGame.heroImage} />
		</main>
	);
}
