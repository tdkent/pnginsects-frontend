import type { Metadata } from "next";
import ImageGallery from "@/components/images/ImageGallery";
import MobileSubnav from "@/components/pages/MobileSubnav";
import PageHeader from "@/components/pages/PageHeader";
import Subnav from "@/components/pages/Subnav";
import { data } from "@/data/diptera.json";
import fly from "@/public/fly.png";

export const metadata: Metadata = {
	title: data.title,
	description: data.description,
};

export default function Diptera() {
	return (
		<>
			<MobileSubnav name={data.name} />
			<div className="page-wrapper">
				<article className="article-container">
					<PageHeader text={data.title} src={fly} altText="Fly" />
					<section className="intro">
						<div className="intro-text">
							<p>
								Diptera, commonly known as flies, are characterised by their
								single pair of wings and second pair of modified wings called
								halteres, which aid in balance during flight. Flies are
								incredibly diverse, with over 150,000 known species. They occupy
								various ecological niches and play essential roles as
								pollinators, decomposers, and predators.
							</p>
							<p>
								<strong>Identification Tips:</strong> Flies have a compact body
								with large, often prominent compound eyes. They possess short
								antennae and mouthparts adapted for piercing, sucking, or
								lapping.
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
