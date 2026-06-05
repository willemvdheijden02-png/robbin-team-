import type { NextConfig } from "next";

/**
 * Proxy-project voor uniqueconsulting.nl.
 *
 * Hoofddoel: rewrites zodat `uniqueconsulting.nl/dashboard` en
 * `uniqueconsulting.nl/klantendashboard` content tonen van het echte
 * dashboard-project (gehost op robbin-dashboard.vercel.app), zonder
 * dat de URL-bar verandert.
 *
 * Robbin's marketing-site content moet later in dit project komen —
 * voor nu is `/` een simpele placeholder.
 */
const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Admin-dashboard onder /dashboard/*
      {
        source: "/dashboard",
        destination: "https://robbin-dashboard.vercel.app/dashboard",
      },
      {
        source: "/dashboard/:path*",
        destination: "https://robbin-dashboard.vercel.app/dashboard/:path*",
      },
      // Klantportaal onder /klantendashboard/*
      {
        source: "/klantendashboard",
        destination: "https://robbin-dashboard.vercel.app/klantendashboard",
      },
      {
        source: "/klantendashboard/:path*",
        destination:
          "https://robbin-dashboard.vercel.app/klantendashboard/:path*",
      },
    ];
  },
};

export default nextConfig;
