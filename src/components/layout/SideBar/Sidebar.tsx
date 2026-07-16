import type { Game } from "../../../types/game";
import { SidebarItem } from "./SidebarItem";
import { Button } from "../../common/Button";

interface SidebarProps {
	games: Game[];
	selectedId: number;
	onSelect: (id: number) => void;
}

export function Sidebar({ games, selectedId, onSelect }: SidebarProps) {
	return (
		<div className="bg-sidebar h-screen p-3 flex flex-col relative">
			<div className="pb-5">
				<h1 className="text-primary text-xs">ARRRCADE</h1>
				<h5 className="text-secondary text-xxs">GAME LAUNCHER</h5>
			</div>
			<div>
				<div className="flex-1 overflow-hidden">
					<h5 className="text-secondary text-xxs">MY GAMES</h5>
				</div>
				<div className="overflow-x-hidden overflow-y-auto max-h-[calc(100vh-100px)] direction-rtl">
					<ul className="direction-ltr">
						{games.map((game) => (
							<SidebarItem
								key={game.id}
								name={game.name}
								favorited={game.favorited}
								selected={game.id === selectedId}
								onClick={() => onSelect(game.id)}
							/>
						))}
					</ul>
				</div>
			</div>

			<div
				className="absolute bottom-0 left-0 right-0 bg-sidebar p-3 z-10 text-xxs
				flex flex-row justify-evenly"
			>
				<Button
					name="Add"
					onClick={() => {
						return;
					}}
				/>
				<Button
					name="Settings"
					onClick={() => {
						return;
					}}
				/>
			</div>
		</div>
	);
}
