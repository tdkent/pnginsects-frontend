import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/dragonflies.json";
import dragonfly from "@/public/dragonfly.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Dragonflies() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={dragonfly} altText="Dragonfly" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Dragonflies belong to the order Odonata. Dragonflies are
								commonly found near freshwater habitats, where they lay their
								eggs and spend their nymph stage underwater. There are around
								175 species in New Guinea, its satellite islands and the
								Bismarck Archipelago. Most species and some genera are not found
								elsewhere.
							</p>
							<p>
								<strong>Identification Tips:</strong> To identify dragonflies,
								observe their robust bodies, large eyes, and distinct wing
								shape. When resting, their wings are spread perpendicular to
								their body in contrast to damselflies. Their eyes are also
								larger than damselflies, with no gap between them (except in
								Ictinogomphus australis)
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
