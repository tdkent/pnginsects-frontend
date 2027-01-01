import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/mantodea.json";
import mantis from "@/public/mantis.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Mantodea() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={mantis} altText="Mantis" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Mantodea, commonly known as praying mantises, are predatory
								insects known for their distinctive elongated bodies, raptorial
								front legs, and their ability to hold their forelimbs in a
								&quot;praying&quot; position.
							</p>
							<p>
								<strong>Identification Tips:</strong> Praying mantises have a
								triangular head that can rotate 180 degrees. Their front legs
								are modified for capturing and grasping prey. Look for their
								slender bodies, triangular pronotum, and compound eyes. Note
								their colouration, body shape, and the presence of unique
								adaptations such as spines or camouflage. Observe their hunting
								behaviour and characteristic &quot;prayer-like&quot; pose.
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
