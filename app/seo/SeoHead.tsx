import React from "react";
import Head from "next/head";
import { useLanguage } from "../context/LanguageContext";
import { LANGUAGES, DEFAULT_LANGUAGE, translations } from "../i18n/translations";
import { BUSINESS, absoluteUrl, pageUrl } from "./site";
import { buildStructuredData } from "./structuredData";

const SeoHead = () => {
  const { lang, t } = useLanguage();
  const url = pageUrl(lang);
  const ogImage = absoluteUrl(BUSINESS.images.office);

  return (
    <Head>
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      <link rel="canonical" href={url} />
      {LANGUAGES.map((alt) => (
        <link key={`hreflang-${alt}`} rel="alternate" hrefLang={alt} href={pageUrl(alt)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={pageUrl(DEFAULT_LANGUAGE)} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BUSINESS.name} />
      <meta property="og:title" content={t.meta.title} />
      <meta property="og:description" content={t.meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content={t.meta.ogLocale} />
      {LANGUAGES.filter((alt) => alt !== lang).map((alt) => (
        <meta
          key={`og-locale-${alt}`}
          property="og:locale:alternate"
          content={translations[alt].meta.ogLocale}
        />
      ))}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t.meta.title} />
      <meta name="twitter:description" content={t.meta.description} />
      <meta name="twitter:image" content={ogImage} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildStructuredData(lang, t)).replace(/</g, "\\u003c"),
        }}
      />
    </Head>
  );
};

export default SeoHead;
