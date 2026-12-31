import { useEffect } from 'react';
import { COMPANY } from '../data/company';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
}

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path = '/',
  image = '/images/hero-infrastructure-light.webp',
  type = 'website',
}) => {
  useEffect(() => {
    const fullTitle = title.includes('VHEEJAYVISHW')
      ? title
      : `${title} | ${COMPANY.legalName}`;
    const canonicalUrl = `${COMPANY.websiteUrl}${path}`;
    const absoluteImage = image.startsWith('http')
      ? image
      : `${COMPANY.websiteUrl}${image}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path, image, type]);

  return null;
};
