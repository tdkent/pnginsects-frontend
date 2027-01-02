import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/butterflies.json";
import butterfly from "@/public/butterfly.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Butterflies() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={butterfly} altText="Butterfly" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Butterflies, like moths, belong to the order Lepidoptera. They
								are known for their vibrant colours, delicate wing structures,
								and charismatic flight. Butterflies are typically diurnal, being
								active during the day, and are commonly seen visiting flowers
								for nectar. There are around 800 species in Papua New Guinea.
							</p>
							<p>
								<strong>Identification Tips:</strong> They have slender bodies,
								clubbed antennae, and two pairs of large, often colorful wings.
								When identifying butterflies, observe their body shape, wing
								structure, and antennae. Pay attention to their colour patterns,
								which can vary dramatically between species and even within
								species.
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
