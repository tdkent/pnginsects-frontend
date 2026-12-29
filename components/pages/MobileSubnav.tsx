import { getImages } from "@/utils/funcs";
import type { CloudinaryResources } from "@/utils/models";
import NewMobileSubnavContents from "./MobileSubnavContents";

interface Props {
	name: string;
}

export default async function MobileSubnav({ name }: Props) {
	const endpoint = name.toLowerCase();
	const { sections }: CloudinaryResources = await getImages(endpoint);
	return <NewMobileSubnavContents sections={sections} />;
}
