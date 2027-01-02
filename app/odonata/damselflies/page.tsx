import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/damselflies.json";
import damselfly from "@/public/damselfly.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Damselflies() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={damselfly} altText="Damselfly" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Damselflies belong to the order Odonata, along with dragonflies,
								and are known for their delicate appearance and graceful flight.
								They are often found near freshwater habitats, such as ponds,
								lakes, and streams, where they lay their eggs and spend their
								nymph stage underwater. Around 285 species are present in New
								Guinea, many endemic.
							</p>
							<p>
								<strong>Identification Tips:</strong> When identifying
								damselflies, note their slender bodies, long and thin wings, and
								their habit of resting with wings held together above their
								bodies. Look for distinguishing features such as colour patterns
								on their wings and body, as well as the shape and colouration of
								their eyes.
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
