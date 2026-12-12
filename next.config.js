/** @type {import('next').NextConfig} */

const nextConfig = {
  sassOptions: {
    additionalData: `$var: red;`,
  },
  i18n: {
    locales: ["es", "en", "fr"],
    defaultLocale: "es",
    // Crawlers must always get Spanish at "/" instead of being redirected by Accept-Language.
    localeDetection: false,
  },
};

module.exports = nextConfig;
