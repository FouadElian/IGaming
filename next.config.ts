import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    // Next 16 allows only the qualities listed here; anything else is coerced
    // to the nearest. 90 is for the full-bleed illustrated bands, where 75
    // bands the gradient skies.
    qualities: [75, 90],
  },
};

export default nextConfig;
