interface ItemProps {
	name: string;
	selected: boolean;
	favorited: boolean;
	onClick: () => void;
}

function underlineOnSelect(selected: boolean) {
	if (selected) return "bg-[length:100%_2px]";
	return "bg-[length:0%_2px] group-hover:bg-[length:100%_2px]";
}

function colorIfFavorite(favorite: boolean) {
	if (favorite) return "text-primary";

	return "";
}

export function SidebarItem({ name, selected, favorited, onClick }: ItemProps) {
	return (
		<li className="py-1.5 last:mb-10">
			<button onClick={onClick}>
				<span
					className={`
						text-xs
						whitespace-nowrap
						bg-bottom-left
						bg-linear-to-r from-current to-current
						bg-no-repeat
						transition-all duration-500 ease-out
						cursor-pointer
						${underlineOnSelect(selected)}
						${colorIfFavorite(favorited)}
					`}
				>
					{name}
				</span>
			</button>
		</li>
	);
}
