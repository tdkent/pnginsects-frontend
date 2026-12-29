"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logo from "../../public/logo.png";
import DarkModeSelect from "./DarkModeSelect";
import MobileNavSelect from "./MobileNavSelect";
import Navbar from "./Navbar";

const Header = () => {
	const [isOpen, setIsOpen] = useState(false);
	useEffect(() => {
		isOpen
			? document.body.classList.add("overflow-hidden")
			: document.body.classList.remove("overflow-hidden");
	}, [isOpen]);
	return (
		<header className="z-50 w-screen border-primary-300 bg-linear-to-r from-primary-800 to-primary-600 max-lg:border-t-2 lg:sticky lg:top-0 lg:bg-linear-to-b dark:border-neutral-800 dark:bg-linear-to-b dark:from-black dark:to-black max-lg:dark:from-25% dark:lg:from-primary-800 dark:lg:to-black">
			<div className="flex h-16 max-w-384 items-center justify-between px-5 3xl:mx-auto sm:h-18 md:px-8 xl:px-14">
				<div className="flex items-center gap-x-6 md:gap-x-9 lg:gap-x-12">
					<Link href="/" onClick={() => setIsOpen(false)} role="button">
						<h1 className="text-primary-300 sm:text-2xl lg:text-3xl xl:text-4xl dark:text-primary-100 lg:dark:text-primary-200">
							Insects of
							<span className="text-2xl leading-5 text-primary-100 max-sm:block sm:pl-2 lg:text-3xl xl:pl-3 xl:text-4xl dark:text-primary-300">
								Papua New Guinea
							</span>
						</h1>
					</Link>
					<div className="flex items-center overflow-hidden max-sm:hidden sm:h-18">
						<div className="relative h-15 w-15 overflow-hidden rounded-full border-[3px] border-primary-300 bg-neutral-50 opacity-90 sm:h-30 sm:w-30">
							<Image
								src={logo}
								alt="Butterfly logo"
								fill
								sizes="114px"
								className="object-contain"
							/>
						</div>
					</div>
				</div>
				<div className="flex gap-x-2 sm:gap-x-6">
					<MobileNavSelect isOpen={isOpen} setIsOpen={setIsOpen} />
					<DarkModeSelect />
				</div>
				<Navbar isOpen={isOpen} setIsOpen={setIsOpen} />
			</div>
		</header>
	);
};

export default Header;
