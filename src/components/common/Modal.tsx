interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	title?: string;
	children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
			<div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] animate-fade-in" />

			<div
				className="relative bg-sidebar rounded-lg px-6 py-4 border-2 border-muted min-w-[332px]"
				onClick={(e) => e.stopPropagation()}
			>
				<div className="flex items-center justify-between mb-4">
					{title && <h5 className="text-primary text-xs">{title}</h5>}
					<button
						onClick={onClose}
						className="font-mono text-red hover:text-secondary cursor-pointer transition-colors text-base"
					>
						X
					</button>
				</div>
				{children}
			</div>
		</div>
	);
}
