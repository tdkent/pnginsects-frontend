import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/phasmida.json";
import leafinsect from "@/public/leafinsect.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Phasmida() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader
						text={data.title}
						src={leafinsect}
						altText="Leaf Insect"
					/>
					<section className="intro">
						<div className="intro-text">
							<p>
								Phasmida, commonly known as stick insects or walking sticks, are
								masters of camouflage. They have elongated bodies resembling
								sticks or plant twigs, making them blend in with their
								surroundings.
							</p>
							<p>
								<strong>Identification Tips:</strong> Look for a stick-like
								appearance, long slender bodies, and typically slow-moving
								behavior. Pay attention to their leg structure, antennae length,
								and the presence of wings. Members of the order are found on all
								continents except Antarctica, but they are most abundant in the
								tropics and subtropics. To observe phasmids, it is best to pay
								close attention to vegetation. They are primarily nocturnal, and
								some species may be more active during certain times of the
								year. Note their body coloration, mimicry of plant structures,
								and unique adaptations such as spines or leaf-shaped appendages.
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
