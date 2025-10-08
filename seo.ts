export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  noindex?: boolean;
}

export const updateMetaTags = (metadata: SEOMetadata) => {
  document.title = metadata.title;

  const setMetaTag = (name: string, content: string, isProperty = false) => {
    const attribute = isProperty ? 'property' : 'name';
    let element = document.querySelector(`meta[${attribute}="${name}"]`);

    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, name);
      document.head.appendChild(element);
    }

    element.setAttribute('content', content);
  };

  setMetaTag('description', metadata.description);

  if (metadata.keywords) {
    setMetaTag('keywords', metadata.keywords);
  }

  if (metadata.noindex) {
    setMetaTag('robots', 'noindex, nofollow');
  } else {
    setMetaTag('robots', 'index, follow');
  }

  const canonicalUrl = metadata.canonical || window.location.href;
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  setMetaTag('og:title', metadata.title, true);
  setMetaTag('og:description', metadata.description, true);
  setMetaTag('og:url', canonicalUrl, true);
  setMetaTag('og:type', metadata.ogType || 'website', true);
  setMetaTag('og:site_name', 'Avenza Consulting', true);

  if (metadata.ogImage) {
    setMetaTag('og:image', metadata.ogImage, true);
  }

  setMetaTag('twitter:card', 'summary_large_image');
  setMetaTag('twitter:title', metadata.title);
  setMetaTag('twitter:description', metadata.description);

  if (metadata.ogImage) {
    setMetaTag('twitter:image', metadata.ogImage);
  }
};

export const siteMetadata = {
  siteName: 'Avenza Consulting',
  siteUrl: 'https://avenza-consulting.netlify.app',
  defaultDescription: 'Expert consulting services to transform your business. Strategic planning, digital transformation, and operational excellence.',
  defaultImage: '/og-image.jpg',
};

export const pageMetadata: Record<string, SEOMetadata> = {
  home: {
    title: 'Avenza Consulting | Expert Business Consulting Services',
    description: 'Transform your business with Avenza Consulting. We provide strategic planning, digital transformation, and operational excellence solutions tailored to your needs.',
    keywords: 'business consulting, strategy consulting, digital transformation, operational excellence, management consulting',
    ogType: 'website',
  },
  services: {
    title: 'Our Services | Avenza Consulting',
    description: 'Comprehensive consulting services including strategic planning, digital transformation, process optimization, and change management to drive business success.',
    keywords: 'consulting services, business strategy, digital solutions, process improvement, change management',
  },
  'strategic-planning': {
    title: 'Strategic Planning Services | Avenza Consulting',
    description: 'Develop winning strategies with our expert strategic planning services. We help businesses define vision, set objectives, and create actionable roadmaps.',
    keywords: 'strategic planning, business strategy, strategic roadmap, vision setting, goal planning',
  },
  'digital-transformation': {
    title: 'Digital Transformation Consulting | Avenza Consulting',
    description: 'Accelerate your digital journey with our transformation consulting. Technology integration, process automation, and digital innovation solutions.',
    keywords: 'digital transformation, technology consulting, digital innovation, process automation, IT strategy',
  },
  'process-optimization': {
    title: 'Process Optimization Services | Avenza Consulting',
    description: 'Streamline operations and boost efficiency with our process optimization services. Lean methodologies, workflow analysis, and continuous improvement.',
    keywords: 'process optimization, operational efficiency, lean consulting, workflow improvement, business processes',
  },
  'change-management': {
    title: 'Change Management Consulting | Avenza Consulting',
    description: 'Navigate organizational change successfully. Our change management experts ensure smooth transitions and stakeholder engagement.',
    keywords: 'change management, organizational change, transformation leadership, stakeholder engagement, change strategy',
  },
  about: {
    title: 'About Us | Avenza Consulting',
    description: 'Learn about Avenza Consulting - our mission, values, and team of expert consultants dedicated to delivering exceptional business results.',
    keywords: 'about avenza, consulting firm, our team, company values, consulting expertise',
  },
  contact: {
    title: 'Contact Us | Avenza Consulting',
    description: 'Get in touch with Avenza Consulting. Schedule a consultation to discuss how we can help transform your business.',
    keywords: 'contact consulting, schedule consultation, business inquiry, get in touch',
  },
};
