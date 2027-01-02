import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/moths.json";
import moth from "@/public/moth.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Moths() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={moth} altText="Moth" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Moths belong to the order Lepidoptera and are closely related to
								butterflies. They are diverse insects with a wide range of
								sizes, shapes, and colors. Moths are typically nocturnal,
								although some species are active during the day.
							</p>
							<p>
								<strong>Identification Tips:</strong> They have stout bodies,
								feathery or filamentous antennae, and two pairs of wings covered
								in scales. Moths often display intricate patterns and cryptic
								colouration, which aid in camouflage. When identifying moths,
								observe their body shape, wing structure and antennae.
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
