import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/hemiptera.json";
import bug from "@/public/bug.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Hemiptera() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={bug} altText="Bug" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Hemiptera includes a diverse group of insects with a wide range
								of adaptations and feeding habits. They have piercing and
								sucking mouthparts, enabling them to feed on plant sap, prey, or
								blood. Hemipterans can be found in terrestrial and aquatic
								habitats worldwide and play vital roles in ecosystems as
								herbivores, predators, and disease vectors.
							</p>
							<p>
								<strong>Identification Tips:</strong> Bugs have characteristic
								mouthparts forming a long, slender proboscis. Their forewings
								are typically half leathery and half membranous, forming an
								&quot;X&quot; shape when at rest. Pay attention to their body
								shape, wing structure, and presence of specialised structures
								like scent glands or enlarged legs. Note their diverse
								colouration and the presence of unique adaptations such as
								camouflage or defensive structures.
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
