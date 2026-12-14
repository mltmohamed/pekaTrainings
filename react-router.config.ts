import type { Config } from "@react-router/dev/config";
import { allLocalizedPaths } from "./src/i18n/paths";

/**
 * Site 100 % statique : chaque page est pré-rendue en HTML au build, en français et en anglais
 * (idéal pour le SEO et pour un hébergement Nginx/Apache sur VPS).
 */
export default {
  appDirectory: "src",
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [...new Set([...getStaticPaths(), ...allLocalizedPaths(), "/404", "/en/404"])];
  },
} satisfies Config;
