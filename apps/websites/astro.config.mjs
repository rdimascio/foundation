import { defineConfig, passthroughImageService } from "astro/config";
import tailwind from "@astrojs/tailwind";
import aws from "astro-sst";
import compress from "astro-compress";
import icon from "astro-icon";

export default defineConfig({
  compressHTML: true,
  integrations: [
    icon(),
    tailwind({
      applyBaseStyles: false,
    }),
    compress(),
  ],
  image: {
    service: passthroughImageService(),
  },
  output: "hybrid",
  adapter: aws(),
});
