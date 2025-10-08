import { useEffect } from 'react';
import { updateMetaTags, pageMetadata, siteMetadata } from '../utils/seo';
import { injectStructuredData, clearStructuredData, organizationSchema } from '../utils/schema';

interface SEOHeadProps {
  page: keyof typeof pageMetadata;
  additionalSchemas?: object[];
}

export const SEOHead = ({ page, additionalSchemas = [] }: SEOHeadProps) => {
  useEffect(() => {
    const metadata = pageMetadata[page];
    const fullUrl = `${siteMetadata.siteUrl}${window.location.pathname}`;

    updateMetaTags({
      ...metadata,
      canonical: fullUrl,
      ogImage: siteMetadata.defaultImage,
    });

    clearStructuredData();
    injectStructuredData([organizationSchema, ...additionalSchemas]);

    return () => {
      clearStructuredData();
    };
  }, [page, additionalSchemas]);

  return null;
};
