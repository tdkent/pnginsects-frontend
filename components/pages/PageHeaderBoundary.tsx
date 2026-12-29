"use client";
import { useEffect } from "react";
import { InView } from "react-intersection-observer";

import useStore from "@/utils/hooks";

export default function PageHeaderBoundary() {
	const changeVisibility = useStore(
		(state) => state.changePageHeaderVisibility,
	);
	// InView doesn't report an element that starts out of view, so reset on
	// unmount to stop the next page inheriting a stale `true`.
	useEffect(() => () => changeVisibility(false), [changeVisibility]);
	return (
		<InView as="div" onChange={(inView) => changeVisibility(inView)}>
			<div id="page-header-boundary" />
		</InView>
	);
}
