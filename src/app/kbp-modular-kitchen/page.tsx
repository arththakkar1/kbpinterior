import type { Metadata } from "next";
import { KbpModularKitchenView } from "@/components/sections/KbpModularKitchenView";

export const metadata: Metadata = {
  title: "KBP Modular Kitchens | Factory Kitchen Systems",
  description:
    "Editorial showcase of KBP Modular Kitchens — Island, Linear, L-Shape, U-Shape, G-Shape, and Parallel kitchen systems fabricated in Ahmedabad since 1971.",
};

export default function KbpModularKitchenPage() {
  return <KbpModularKitchenView />;
}
