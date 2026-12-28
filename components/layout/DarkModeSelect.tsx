"use client";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export default function DarkModeSelect() {
	const [isDark, setIsDark] = useState(false);

	const handleClick = () => {
		if (isDark) {
			localStorage.colorScheme = "light";
		} else {
			localStorage.colorScheme = "dark";
		}
		setIsDark((prev) => !prev);
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: listen for changes to isDark
	useEffect(() => {
		if (
			localStorage.colorScheme === "dark" ||
			(window.matchMedia("(prefers-color-scheme: dark").matches &&
				!localStorage.colorScheme)
		) {
			// add class to <html> tag
			document.documentElement.classList.add("dark");
			setIsDark(true);
		} else {
			// remove class from <html> tag
			document.documentElement.classList.remove("dark");
			setIsDark(false);
		}
	}, [isDark]);

	return (
		<button
			onClick={handleClick}
			className="hover:cursor-pointer"
			aria-label="Dark Mode"
			type="button"
		>
			{isDark ? (
				<MoonIcon className="h-8 w-8 text-primary-50 xl:h-9 xl:w-9" />
			) : (
				<SunIcon className="h-8 w-8 text-primary-100 xl:h-9 xl:w-9" />
			)}
		</button>
	);
}
