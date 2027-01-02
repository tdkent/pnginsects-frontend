import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";

import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/trichoptera.json";
import caddisfly from "@/public/caddisfly.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Trichoptera() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={caddisfly} altText="Caddisfly" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Trichoptera, commonly known as caddisflies, are closely related
								to Lepidoptera (butterflies and moths) and share some
								similarities in appearance, such as having scaled wings.
								However, caddisflies can be distinguished by their unique
								tent-like shape and behavioral traits.
							</p>
							<p>
								<strong>Identification Tips:</strong> Caddisflies can be
								identified by their small to medium-sized bodies, typically
								ranging from a few millimeters to a few centimeters in length.
								They have two pairs of hairy, membranous wings that are held in
								a tent-like manner over their bodies when at rest. The wings are
								often adorned with intricate patterns, varying in coloration
								from translucent to dark brown or black.
							</p>
						</div>
						<Subnav name={data.name} />
					</section>
					<ImageGallery name={data.name} />
				</article>
			</div>
		</>
	);
}
