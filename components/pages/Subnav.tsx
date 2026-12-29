import { getImages } from "@/utils/funcs";
import type { CloudinaryResources } from "@/utils/models";
import SubnavContents from "./SubnavContents";

interface Props {
	name: string;
}

export default async function Subnav({ name }: Props) {
	const endpoint = name.toLowerCase();
	const { sections }: CloudinaryResources = await getImages(endpoint);
	return <SubnavContents sections={sections} />;
}
