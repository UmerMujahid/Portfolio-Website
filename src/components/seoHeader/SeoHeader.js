import React from "react";
import { Helmet } from "react-helmet";
import {
  greeting,
  seo,
  socialMediaLinks,
  experience,
  contactPageData,
  contactInfo,
  certifications,
} from "../../portfolio.js";

function SeoHeader() {
  const sameAs = socialMediaLinks
    .filter(
      (media) =>
        !(media.link.startsWith("tel") || media.link.startsWith("mailto"))
    )
    .map((media) => media.link);

  const internships = experience.sections?.find(
    (section) => section.title === "Internships"
  )?.experiences;
  const work = experience.sections?.find((section) => section.work)
    ?.experiences;
  const latestRole = (internships && internships[0]) || (work && work[0]);

  const credentials = certifications.certifications.map((certification) => ({
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    url: certification.certificate_link,
    name: certification.title,
    description: certification.subtitle,
  }));

  const data = {
    "@context": "https://schema.org/",
    "@type": "Person",
    name: greeting.title,
    url: seo?.og?.url,
    email: contactInfo.email_address,
    telephone: contactPageData.phoneSection?.subtitle,
    sameAs,
    jobTitle: latestRole?.title || greeting.nickname,
    worksFor: latestRole?.company
      ? {
          "@type": "Organization",
          name: latestRole.company,
        }
      : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: contactPageData.addressSection?.locality,
      addressRegion: contactPageData.addressSection?.region,
      addressCountry: contactPageData.addressSection?.country,
      postalCode: contactPageData.addressSection?.postalCode,
      streetAddress: contactPageData.addressSection?.streetAddress,
    },
    hasCredential: credentials,
  };

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta property="og:title" content={seo?.og?.title} />
      <meta property="og:type" content={seo?.og?.type} />
      <meta property="og:url" content={seo?.og?.url} />
      <meta property="og:image" content={seo?.og?.image} />
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

export default SeoHeader;
