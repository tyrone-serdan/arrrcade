interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	children: React.ReactNode;
}

export function Modal({ isOpen, onClose, children }: ModalProps) {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
			{/* Blurred backdrop */}
			<div className="absolute inset-0 bg-black/10 backdrop-blur-xs animate-fade-in" />

			{/* Content panel */}
			<div
				className="relative bg-surface rounded-lg p-6 shadow-xl"
				onClick={(e) => e.stopPropagation()}
			>
				{children}
			</div>
		</div>
	);
}
