"use client";
import { useEffect, useState } from "react";
import Modal from "@/components/modal/Modal";
import photoIcon from "@/public/photo.svg";
import type { Resource } from "@/utils/models";
import ImageWIthFallback from "./ImageWIthFallback";

interface Props {
	idx: number;
	img: Resource;
	imgs: Resource[];
	sectionName: string;
}

export default function SingleImage(props: Props) {
	const {
		img: { caption },
	} = props;
	const [isOpen, setIsOpen] = useState(false);
	// body scroll lock
	const [wrapper, setWrapper] = useState<HTMLElement | null>(null);
	const [scrollTop, setScrollTop] = useState(0);

	useEffect(() => setWrapper(document.getElementById("wrapper")), []);

	const handleClick = (value: boolean) => {
		if (!wrapper) return;
		// the thumbnail keeps focus behind the modal, so Enter or Space can click it again
		if (value && isOpen) return;

		setIsOpen(value);
		value && setScrollTop(window.scrollY);
		value
			? wrapper.classList.add("scroll-lock")
			: wrapper.classList.remove("scroll-lock");
	};

	useEffect(() => {
		wrapper && isOpen
			? wrapper.scroll(0, scrollTop)
			: window.scrollTo(0, scrollTop);
	});

	// caption innerHTML
	const createMarkup = () => {
		return { __html: caption };
	};

	return (
		<>
			{isOpen && <Modal handleClick={handleClick} {...props} />}
			<figure className="my-0 grow-0 basis-full sm:my-0 sm:basis-1/2 sm:p-1 lg:basis-1/3">
				<div className="relative mb-8 pb-4">
					<button
						onClick={() => handleClick(true)}
						style={{ backgroundImage: `url(${photoIcon.src})` }}
						className="relative aspect-3/2 w-full border border-neutral-300 bg-size-[12.5%] bg-center bg-no-repeat hover:cursor-pointer dark:border-neutral-800"
						type="button"
						aria-label="View Larger Image"
						tabIndex={0}
					>
						<ImageWIthFallback {...props} />
					</button>
					{caption && (
						<figcaption
							className="absolute mt-0.5 w-full text-center text-xs"
							dangerouslySetInnerHTML={createMarkup()}
						/>
					)}
				</div>
			</figure>
		</>
	);
}
