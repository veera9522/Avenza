export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Avenza Consulting',
  url: 'https://avenza-consulting.netlify.app',
  logo: 'https://avenza-consulting.netlify.app/logo.png',
  description: 'Expert consulting services to transform your business',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Service',
    email: 'info@avenza-consulting.com',
  },
  sameAs: [
    'https://linkedin.com/company/avenza-consulting',
    'https://twitter.com/avenzaconsult',
  ],
};

export const webPageSchema = (title: string, description: string, url: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  description: description,
  url: url,
  publisher: {
    '@type': 'Organization',
    name: 'Avenza Consulting',
  },
});

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const serviceSchema = (name: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: name,
  description: description,
  provider: {
    '@type': 'Organization',
    name: 'Avenza Consulting',
  },
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  serviceType: 'Business Consulting',
});

export const injectStructuredData = (schemas: object[]) => {
  schemas.forEach((schema, index) => {
    const scriptId = `structured-data-${index}`;
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);
  });
};

export const clearStructuredData = () => {
  document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
    if (script.id.startsWith('structured-data-')) {
      script.remove();
    }
  });
};
