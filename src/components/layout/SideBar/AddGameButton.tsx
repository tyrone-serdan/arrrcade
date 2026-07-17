import { useState } from "react";
import { Button } from "../../common/Button";
import { Modal } from "../../common/Modal";

export function AddGameButton() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button name="Add" onClick={() => setIsOpen(true)} />
			<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Add Game">
				<p className="text-white">Add Game</p>
			</Modal>
		</>
	);
}
