import imageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "@/lib/sanity/client";

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function urlForImage(source: unknown) {
  if (!builder || !source) {
    return "/assets/products/fallback-card.svg";
  }

  return builder.image(source).width(1200).fit("max").auto("format").url();
}
