import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Menstrual Health Hub Kenya",
    short_name: "MH Hub Kenya",
    description: "Knowledge. Dignity. Support. Period. — Kenya's menstrual health education and support platform.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffdf8",
    theme_color: "#9333ea",
    icons: [
      {
        src: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌸</text></svg>",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
