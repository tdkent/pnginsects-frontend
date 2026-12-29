"use client";
import {
	ArrowUpIcon,
	ChevronDownIcon,
	ChevronRightIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect, useState } from "react";

import useStore from "@/utils/hooks";

interface Props {
	sections: string[];
}

export default function MobileSubnavContents({ sections }: Props) {
	const [isOpen, setIsOpen] = useState(false);
	// lock scroll
	useEffect(() => {
		isOpen
			? document.body.classList.add("overflow-hidden")
			: document.body.classList.remove("overflow-hidden");
	}, [isOpen]);
	// intersection observer
	const [headerDiv, setHeaderDiv] = useState<HTMLElement | null>(null);
	const isFooterVisible = useStore((state) => state.isFooterVisible);
	const isPageHeaderVisible = useStore((state) => state.isPageHeaderVisible);
	useEffect(() => {
		setHeaderDiv(document.getElementById("page-header-boundary"));
	}, []);
	return (
		<nav className="sticky top-0 z-10 w-full border-y border-primary-700 bg-primary-50 py-3 font-semibold text-primary-700 transition-opacity duration-300 max-lg:opacity-100 lg:hidden dark:border-t-black dark:border-b-neutral-800 dark:bg-black dark:font-light dark:text-neutral-50">
			<div className="flex flex-col lg:hidden">
				<div className="flex items-center justify-between px-4 md:px-8 lg:hidden">
					<button
						className="flex items-center hover:cursor-pointer"
						onClick={() => setIsOpen((prev) => !prev)}
						tabIndex={-1}
						aria-label="Subnavigation Menu"
						type="button"
					>
						{isOpen ? (
							<ChevronDownIcon className="h-4 w-4" />
						) : (
							<ChevronRightIcon className="h-4 w-4" />
						)}
						<div className="pl-2">Page contents</div>
					</button>
					<button
						onClick={() => {
							setIsOpen(false);
							document
								.querySelector("#wrapper")
								?.scrollIntoView({ behavior: "instant" });
						}}
						tabIndex={-1}
						className={`${
							!headerDiv || isPageHeaderVisible || isFooterVisible || isOpen
								? "pointer-events-none opacity-0"
								: "opacity-100"
						} flex items-center px-1 transition-opacity duration-300 hover:cursor-pointer`}
						type="button"
					>
						<div className="pr-2">Back to top</div>
						<ArrowUpIcon className="h-4 w-4" />
					</button>
				</div>
				{isOpen && (
					<div className="h-screen px-4 py-3">
						<ul className="h-[calc(65vh)] overflow-y-scroll py-2 text-primary-700 dark:text-neutral-50">
							{sections?.map((section) => {
								return (
									<li
										key={section}
										className="px-6 py-3 text-sm md:px-8 md:py-4"
									>
										<Link onClick={() => setIsOpen(false)} href={`#${section}`}>
											{section}
										</Link>
									</li>
								);
							})}
						</ul>
					</div>
				)}
			</div>
		</nav>
	);
}
