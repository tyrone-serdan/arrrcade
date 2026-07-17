import { useState } from "react";
import { Button } from "../../common/Button";
import { Modal } from "../../common/Modal";

export function SettingsButton() {
	const [isOpen, setIsOpen] = useState(false);
	const [folders, setFolders] = useState<string[]>([]);
	const [scanFrequency, setScanFrequency] = useState(30);
	const [scanOnStartup, setScanOnStartup] = useState(false);

	function updateFolder(index: number, value: string) {
		setFolders(folders.map((f, i) => (i === index ? value : f)));
	}

	function removeFolder(index: number) {
		setFolders(folders.filter((_, i) => i !== index));
	}

	return (
		<>
			<Button name="Settings" onClick={() => setIsOpen(true)} />
			<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Settings">
				<div className="flex flex-col gap-4">
					<div className="flex items-center justify-between">
						<span className="text-white text-xs">Add Game Folder</span>
						<Button name="+ Add" onClick={() => setFolders([...folders, ""])} />
					</div>

					{folders.length > 0 && (
						<div className="flex flex-col gap-1 max-h-[140px] overflow-y-auto">
							{folders.map((folder, i) => (
								<div key={i} className="flex items-center gap-2">
									<input
										type="text"
										value={folder}
										onChange={(e) => updateFolder(i, e.target.value)}
										placeholder="C:/Path/To/Games/"
										className="flex-1 bg-muted text-white text-xs px-2 py-1 rounded outline-none border border-muted focus:border-primary transition-colors"
									/>
									<button
										onClick={() => removeFolder(i)}
										className="w-[170px] text-left text-red hover:text-secondary text-xs cursor-pointer transition-colors"
									>
										X
									</button>
								</div>
							))}
						</div>
					)}

					<div className="border-t border-muted" />

					<div>
						<span className="text-white text-xs">Game Folder Scanning Frequency</span>
					</div>

					<div className="flex items-center gap-2">
						<input
							type="number"
							value={scanFrequency}
							onChange={(e) => setScanFrequency(Number(e.target.value))}
							className="w-16 bg-muted text-white text-center text-xs px-2 py-1 rounded outline-none border border-muted focus:border-primary transition-colors [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
						/>
						<span className="text-white text-xs">Minutes (set to 0 to disable)</span>
					</div>

					<div className="flex items-center gap-2">
						<button
							onClick={() => setScanOnStartup(!scanOnStartup)}
							className={`w-16 text-xs px-2 py-1 rounded border transition-colors cursor-pointer ${
								scanOnStartup
									? "bg-muted border-primary text-primary"
									: "bg-muted border-muted text-white/50"
							}`}
						>
							{scanOnStartup ? "True" : "False"}
						</button>
						<span className="text-white text-xs">Scan on Startup</span>
					</div>

					<div className="flex justify-between">
						<Button name="Scan Now" onClick={() => console.log("scan")} />
						<Button name="Save & Close" onClick={() => setIsOpen(false)} />
					</div>
				</div>
			</Modal>
		</>
	);
}
