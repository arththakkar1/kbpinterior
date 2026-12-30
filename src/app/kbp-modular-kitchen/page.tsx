import { pageMetadata } from "@/lib/seo";
import { KbpModularKitchenView } from "@/components/sections/KbpModularKitchenView";

import { getCachedCmsData } from "@/lib/cms-cache";

export async function generateMetadata() {
  const { site_seo } = await getCachedCmsData();
  return pageMetadata("/kbp-modular-kitchen", site_seo.kitchenTitle,
    "Explore KBP Modular Kitchens — Island, L-Shape, Parallel, U-Shape, and G-Shape modular kitchens manufactured in Ahmedabad.",
    "/images/modular-kitchens/island/island-kitchen-01.webp");
}

export default function KbpModularKitchenPage() {
  return <KbpModularKitchenView />;
}
