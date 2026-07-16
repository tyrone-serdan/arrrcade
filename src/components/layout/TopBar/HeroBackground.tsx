interface HeroBgProps {
	heroBg: string;
}

export function HeroBackground({ heroBg }: HeroBgProps) {
	return (
		<div
			className="bg-contain bg-right bg-top bg-no-repeat h-full w-full"
			style={{
				backgroundImage: `
      linear-gradient(to right, #121212 0%, transparent 50%),
      linear-gradient(to top, #121212 0%, transparent 50%),
      url(${heroBg})
    `,
			}}
		></div>
	);
}
