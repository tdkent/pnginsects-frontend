"use client";
import { ArrowUpCircleIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import useStore from "@/utils/hooks";

export default function BackToTop() {
	const pathname = usePathname();
	const isPageHeaderVisible = useStore((state) => state.isPageHeaderVisible);

	const validPaths = [
		"/blattodea",
		"/coleoptera",
		"/diptera",
		"/hemiptera",
		"/hymenoptera",
		"/lepidoptera/butterflies",
		"/lepidoptera/moths",
		"/mantodea",
		"/odonata/dragonflies",
		"/odonata/damselflies",
		"/orthoptera",
		"/phasmida",
		"/trichoptera",
	];

	const isValidPath = validPaths.includes(pathname);

	return (
		<button
			className={`${!isValidPath && "hidden"} ${
				isPageHeaderVisible ? "opacity-0" : "opacity-100"
			} sticky bottom-6 left-full mr-6 mb-6 flex w-fit items-center justify-end gap-x-2 place-self-end rounded-xl bg-black/60 p-4 whitespace-nowrap text-white transition-opacity duration-300 hover:cursor-pointer max-lg:hidden dark:bg-neutral-500/75`}
			onClick={() => {
				document
					.querySelector("#wrapper")
					?.scrollIntoView({ behavior: "instant" });
			}}
			type="button"
		>
			Back to top
			<ArrowUpCircleIcon className="h-4 w-4" />
		</button>
	);
}
