import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/orthoptera.json";
import grasshopper from "@/public/grasshopper.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Orthoptera() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader
						text={data.title}
						src={grasshopper}
						altText="Grasshopper"
					/>
					<section className="intro">
						<div className="intro-text">
							<p>
								Orthoptera encompasses insects such as grasshoppers, crickets,
								and katydids. They are characterized by their strong hind legs
								adapted for jumping, well-developed wings (in some species), and
								sound-producing structures used for communication.
							</p>
							<p>
								<strong>Identification Tips:</strong> Grasshoppers have robust
								bodies and long hind legs built for jumping. Their antennae are
								short. Crickets have flattened bodies and long antennae, and
								their songs are produced by rubbing their wings together. They
								are often darkly coloured. Katydids are often leaf-like with
								long antennae and can produce loud, rhythmic songs. Pay
								attention to their body shape, leg structure, and presence of
								wings.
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
