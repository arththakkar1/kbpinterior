import type { CSSProperties } from "react";

export type MobileAspectRatio =
  | "9/16"
  | "3/4"
  | "4/5"
  | "1/1"
  | "4/3"
  | "16/9"
  | "auto";

export const MOBILE_ASPECT_OPTIONS: {
  value: MobileAspectRatio;
  label: string;
}[] = [
  { value: "9/16", label: "9:16 (Portrait)" },
  { value: "3/4", label: "3:4 (Tall)" },
  { value: "4/5", label: "4:5 (Feed)" },
  { value: "1/1", label: "1:1 (Square)" },
  { value: "4/3", label: "4:3 (Classic)" },
  { value: "16/9", label: "16:9 (Wide)" },
  { value: "auto", label: "Auto (Original)" },
];

export function mobileAspectAttrs(aspect?: MobileAspectRatio): {
  "data-mob-aspect"?: MobileAspectRatio;
  style?: CSSProperties;
} {
  if (!aspect) return {};
  return {
    "data-mob-aspect": aspect,
    style: {
      "--kbp-mob-aspect": aspect === "auto" ? "auto" : aspect.replace("/", " / "),
    } as CSSProperties,
  };
}
