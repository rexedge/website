import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { site } from "@/content/site";

// Teach tailwind-merge the custom type scale, so `text-h1` and `text-white` are not treated as the same group.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "display-sm",
            "h1",
            "h1-sm",
            "h2",
            "h2-sm",
            "h3",
            "card",
            "h4",
            "lead",
            "lead-sm",
            "copy",
            "small",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Turns a site path such as "/work" into a full URL on the live domain. */
export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
