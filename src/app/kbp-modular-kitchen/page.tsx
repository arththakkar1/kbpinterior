import type { Metadata } from "next";
import { KbpModularKitchenView } from "@/components/sections/KbpModularKitchenView";

export const metadata: Metadata = {
  title: "KBP Modular Kitchens | Architectural Culinary Systems",
  description:
    "Single-page editorial showcase of KBP Modular Kitchens — Island, Linear, L-Shape, and Parallel architectural kitchen systems engineered in Ahmedabad since 1971.",
};

export default function KbpModularKitchenPage() {
  return <KbpModularKitchenView />;
}
