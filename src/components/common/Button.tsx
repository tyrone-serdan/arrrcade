interface ButtonProps {
	name: string;
	onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export function Button({ name, onClick }: ButtonProps) {
	return (
		<button
			onClick={onClick}
			className="bg-surface text-secondary px-4 py-2 rounded hover:bg-muted transition-colors cursor-pointer"
		>
			{name}
		</button>
	);
}
