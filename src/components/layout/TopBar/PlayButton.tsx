import { useState } from "react";

const BUTTON_TEXT = {
	PLAY: "PLAY",
	STOP: "STOP",
};

function adjustButtonLabel(previous: string) {
	if (previous === BUTTON_TEXT.PLAY) return BUTTON_TEXT.STOP;
	return BUTTON_TEXT.PLAY;
}

function underlineClasses(label: string) {
	if (label === BUTTON_TEXT.PLAY) return "text-secondary bg-[length:0%_2px]";
	return "text-red bg-[length:100%_2px]";
}

export function PlayButton() {
	const [btnLabel, setBtnLabel] = useState<string>(BUTTON_TEXT.PLAY);

	return (
		<button
			className="group cursor-pointer mt-auto text-left"
			onClick={() => setBtnLabel((prev) => adjustButtonLabel(prev))}
		>
			<span
				className={`text-2xl bg-left-bottom bg-gradient-to-r from-current to-current bg-no-repeat transition-all duration-500 ease-out ${underlineClasses(btnLabel)}`}
			>
				{btnLabel}
			</span>
		</button>
	);
}
