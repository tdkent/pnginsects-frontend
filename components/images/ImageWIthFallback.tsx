import Image from "next/image";
import { useEffect, useState } from "react";

import type { Resource } from "@/utils/models";
import fallbackImage from "../../public/fallback-sm.jpg";

interface Props {
	idx: number;
	sectionName: string;
	img: Resource;
}

export default function ImageWIthFallback(props: Props) {
	const {
		idx,
		sectionName,
		img: { secure_url },
	} = props;
	const [error, setError] = useState(false);

	// biome-ignore lint/correctness/useExhaustiveDependencies: listen for changes to secure_url
	useEffect(() => {
		setError(false);
	}, [secure_url]);
	return (
		<Image
			src={error ? fallbackImage : secure_url}
			alt={`${sectionName} ${idx + 1}`}
			fill
			sizes="(min-width: 1536px) 475px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
			className="object-cover"
			quality={25}
			onError={() => setError(true)}
		/>
	);
}
