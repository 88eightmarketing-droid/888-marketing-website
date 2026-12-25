import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "888 Marketing", short_name: "888", description: "Software, websites and brands", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#121110", icons: [{ src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" }] };
}
