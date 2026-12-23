import { cache } from "react"

import { CloudinaryResources } from "@/utils/models"
import { backendUrl } from "../lib/constants"

// Originals are several MB each, and Next's image optimizer downloads the source
// again for every width and quality. Request a smaller copy to save bandwidth.
const resizeAtSource = (url: string) =>
  url.replace("/image/upload/", "/image/upload/c_limit,w_1600,q_auto/")

export const getImages = cache(
  async (endpoint: string): Promise<CloudinaryResources> => {
    const response = await fetch(`${backendUrl}/${endpoint}`, {
      next: { revalidate: 1 },
    })
    if (!response.ok) {
      throw new Error("Failed to fetch image data")
    }
    const data: CloudinaryResources = await response.json()
    return {
      ...data,
      resources: data.resources?.map((section) => ({
        ...section,
        images: section.images.map((img) => ({
          ...img,
          secure_url: resizeAtSource(img.secure_url),
        })),
      })),
    }
  }
)
