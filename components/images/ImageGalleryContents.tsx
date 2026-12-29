"use client";
import { useEffect, useState } from "react";
import { InView } from "react-intersection-observer";
import Loading from "@/components/pages/Loading";
import useStore from "@/utils/hooks";
import type { Resource } from "@/utils/models";
import SingleImage from "./SingleImage";

interface Props {
	resources: {
		sectionName: string;
		images: Resource[];
	}[];
}

export default function ImageGalleryContents({ resources }: Props) {
	// set margin for intersection observer
	const [bottomMargin, setBottomMargin] = useState("");
	useEffect(() => {
		const headerSize = 115;
		const marginAndPadding = 48 + 64;
		setBottomMargin(`${headerSize - window.innerHeight + marginAndPadding}px`);
	}, []);
	const changeVisibility = useStore((state) => state.changeSectionVisibility);
	// wait for component to mount
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);
	if (!mounted) {
		return (
			<div>
				<Loading />
			</div>
		);
	}
	return (
		<div>
			{resources?.map(({ sectionName, images }) => {
				return (
					<section
						key={sectionName}
						id={sectionName}
						className={`mt-12 w-full ${
							sectionName !== "Tiles" && "border-t"
						} border-neutral-200 pt-16 lg:mt-0 lg:pt-32 dark:border-neutral-800`}
					>
						<InView
							as="div"
							id={sectionName}
							rootMargin={`0px 0px ${bottomMargin} 0px`}
							onChange={(inView, entry) =>
								inView && changeVisibility(entry.target.id)
							}
						/>
						{sectionName !== "Tiles" && <h3 className="mb-6">{sectionName}</h3>}
						<div className="flex flex-wrap">
							{images.map((img, i, arr) => {
								return (
									<SingleImage
										key={img.asset_id}
										idx={i}
										img={img}
										imgs={arr}
										sectionName={sectionName}
									/>
								);
							})}
						</div>
					</section>
				);
			})}
		</div>
	);
}
