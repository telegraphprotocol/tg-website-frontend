const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com";

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Telegraph Protocol",
    url: baseUrl,
    logo: `${baseUrl}/t-logo.png`,
    description:
      "The marketplace where the world's intelligence competes for every task. Ranked by performance. Driven by demand.",
    sameAs: [
      "https://x.com/Telegraphprotoc",
      "https://github.com/telegraphprotocol",
      "https://www.npmjs.com/package/@telegraphprotocol/telegraph-protocol-mcp",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      email: "info@telegraphprotocol.com",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Telegraph Protocol",
    url: baseUrl,
    description:
      "One integration gives agents, applications and enterprises access to an ever-evolving marketplace of specialist intelligence, continuously evaluated and ranked by task.",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Intelligence marketplace",
    provider: {
      "@type": "Organization",
      name: "Telegraph Protocol",
    },
    description:
      "The marketplace for the world's intelligence. Providers (miners) supply models, APIs, data and tools for defined tasks called Intents, and are ranked per Intent on measured performance.",
    areaServed: "Worldwide",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
