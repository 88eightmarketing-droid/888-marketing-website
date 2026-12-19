import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "888 Marketing", short_name: "888", description: "Websites, brands and business systems", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#18201d", icons: [{ src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" }] };
}
