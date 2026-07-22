import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./lib/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Explicit allow-list used across the site — keep in sync with any quality={} props.
    qualities: [75, 80, 85, 90, 95, 100],
  },
};

export default withNextIntl(nextConfig);
