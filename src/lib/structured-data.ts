import { experience, faq, projects, siteConfig } from "@/content/site";

const personId = `${siteConfig.url}/#person`;
const websiteId = `${siteConfig.url}/#website`;
const companyId = `${siteConfig.url}/#pullstack`;
const profilePageId = `${siteConfig.url}/#profilepage`;
const projectsId = `${siteConfig.url}/#projects`;

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: siteConfig.city,
  addressRegion: siteConfig.region,
  addressCountry: siteConfig.country,
};

export function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.studio,
        description: siteConfig.description,
        inLanguage: "en-KE",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        givenName: siteConfig.firstName,
        familyName: siteConfig.lastName,
        jobTitle: siteConfig.role,
        description: siteConfig.description,
        url: siteConfig.url,
        mainEntityOfPage: { "@id": profilePageId },
        email: siteConfig.email,
        telephone: siteConfig.phone,
        address: postalAddress,
        image: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/images/derick-rono-hero.jpg`,
          width: 2688,
          height: 1512,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: siteConfig.education.school,
        },
        hasCredential: siteConfig.certifications.map((certification) => ({
          "@type": "EducationalOccupationalCredential",
          name: certification.name,
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: certification.issuer,
          },
        })),
        hasOccupation: {
          "@type": "Occupation",
          name: siteConfig.role,
          occupationLocation: [
            { "@type": "City", name: siteConfig.city },
            { "@type": "Country", name: siteConfig.countryName },
          ],
          skills: siteConfig.skills
            .flatMap((group) => group.items)
            .join(", "),
        },
        worksFor: { "@id": companyId },
        knowsAbout: [...siteConfig.expertise],
        knowsLanguage: ["English", "Swahili"],
      },
      {
        "@type": "Organization",
        "@id": companyId,
        name: siteConfig.company,
        url: siteConfig.companyUrl,
        description:
          "Software studio building backend systems, APIs, and AI-powered products for client platforms.",
        founder: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: siteConfig.url,
        name: `${siteConfig.name} | ${siteConfig.role}`,
        description: siteConfig.description,
        inLanguage: "en-KE",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/images/derick-rono-hero.jpg`,
          width: 2688,
          height: 1512,
        },
        dateModified: "2026-12-11",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: siteConfig.studio,
        description: siteConfig.shortDescription,
        url: siteConfig.url,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        image: `${siteConfig.url}/images/derick-rono-hero.jpg`,
        logo: `${siteConfig.url}/icon-512.png`,
        founder: { "@id": personId },
        address: postalAddress,
        areaServed: [
          { "@type": "City", name: siteConfig.city },
          { "@type": "Country", name: siteConfig.countryName },
          { "@type": "Place", name: "Worldwide" },
        ],
        geo: {
          "@type": "GeoCoordinates",
          latitude: -1.2921,
          longitude: 36.8219,
        },
        serviceType: [
          ...siteConfig.expertise,
          ...siteConfig.services.map((service) => service.title),
        ],
        knowsAbout: [...siteConfig.expertise],
      },
      {
        "@type": "ItemList",
        "@id": projectsId,
        name: "Selected projects",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.summary,
            genre: project.category,
            keywords: project.stack,
            temporalCoverage: project.period,
            author: { "@id": personId },
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#experience`,
        name: "Professional experience",
        numberOfItems: experience.length,
        itemListElement: experience.map((job, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Occupation",
            name: job.role,
            description: `${job.company}: ${job.summary}`,
            startDate: job.period.split(" to ")[0],
            ...(job.period.includes("Present")
              ? {}
              : { endDate: job.period.split(" to ")[1] }),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: `${siteConfig.url}/#about`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Experience",
            item: `${siteConfig.url}/#experience`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Projects",
            item: `${siteConfig.url}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Contact",
            item: `${siteConfig.url}/#contact`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq`,
        url: `${siteConfig.url}/#faq`,
        inLanguage: "en-KE",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}
