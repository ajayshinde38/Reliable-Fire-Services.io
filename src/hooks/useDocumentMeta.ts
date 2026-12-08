import { useEffect } from 'react';
import seoData from '../data/seo.json';

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
}

export function useDocumentMeta({ title, description, canonicalPath }: DocumentMetaOptions) {
  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    if (canonicalPath) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${seoData.siteUrl}${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);
}

export function getRouteSeo(path: string) {
  return (
    seoData.routes.find((r) => r.path === path) ?? {
      path,
      title: seoData.defaultTitle,
      description: seoData.defaultDescription,
    }
  );
}

