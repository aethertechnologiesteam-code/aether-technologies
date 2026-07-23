import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./lib/i18n/request.ts");

const nextConfig: NextConfig = {
  // Keep Next.js route/dev indicators out of visual QA and production screenshots.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Explicit allow-list used across the site — keep in sync with any quality={} props.
    qualities: [75, 80, 85, 90, 95, 100],
    // Avoid oversized derivatives for editorial card photography.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [96, 128, 256, 384],
  },
};

export default withNextIntl(nextConfig);
