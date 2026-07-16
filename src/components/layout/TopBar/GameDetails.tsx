import { Game } from "../../../types/game";

interface GameDetailsProps {
	game: Game;
}

function shortenName(name: string) {
	const LIMIT = 20;

	if (name.length >= LIMIT) return name.slice(0, LIMIT - 3) + "...";
	return name;
}

export function GameDetails({ game }: GameDetailsProps) {
	return (
		<main>
			{game ? (
				<div>
					<h1 className="text-[32px] text-primary min-h-[96px]">
						{shortenName(game.name).toLocaleUpperCase()}
					</h1>
					<p>
						{game.hoursPlayed} hrs - {game.storageUsed} GBs
					</p>
				</div>
			) : (
				<p>Select a game</p>
			)}
		</main>
	);
}
