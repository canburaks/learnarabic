import { createElement } from "react";
import type { LucideProps } from "lucide-react";
import { getIcon } from "@/lib/icons";

/** Renders an icon named in JSON content (see lib/icons.ts). */
export function DynamicIcon({ name, ...props }: { name: string } & LucideProps) {
  return createElement(getIcon(name), props);
}
