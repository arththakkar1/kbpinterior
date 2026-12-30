import type { Metadata } from "next";
import { KbpModularKitchenView } from "@/components/sections/KbpModularKitchenView";

export const metadata: Metadata = {
  title: "KBP Modular Kitchens | Factory-Made Modular Kitchens",
  description:
    "Explore KBP Modular Kitchens — Island, L-Shape, Parallel, U-Shape, and G-Shape modular kitchens manufactured in Ahmedabad.",
};

export default function KbpModularKitchenPage() {
  return <KbpModularKitchenView />;
}
