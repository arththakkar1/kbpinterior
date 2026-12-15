import {
  Armchair,
  ClipboardCheck,
  Compass,
  Hammer,
  Layers,
  Paintbrush,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { DepartmentId } from "@/lib/site-data";

export const DISCIPLINE_ICONS: Record<DepartmentId, LucideIcon> = {
  "space-planning": Compass,
  "civil-structural": Layers,
  mep: Zap,
  "carpentry-millwork": Hammer,
  "surface-finishes": Paintbrush,
  "furniture-furnishings": Armchair,
  "hardware-decor": Wrench,
  "management-handover": ClipboardCheck,
};
