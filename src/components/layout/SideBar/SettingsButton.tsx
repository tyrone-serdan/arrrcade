import { useState } from "react";
import { Button } from "../../common/Button";
import { Modal } from "../../common/Modal";

export function SettingsButton() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button name="Settings" onClick={() => setIsOpen(true)} />
			<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<p className="text-white">Settings</p>
			</Modal>
		</>
	);
}
