import type { Config } from "@react-router/dev/config";
import { trainings } from "./src/data/trainings";

/**
 * Site 100 % statique : chaque page est pré-rendue en HTML au build
 * (idéal pour le SEO et pour un hébergement Nginx/Apache sur VPS).
 */
export default {
  appDirectory: "src",
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(),
      ...trainings.map((training) => `/formations/${training.slug}`),
      "/404",
    ];
  },
} satisfies Config;
