import React from 'react';
import { useLocation } from 'react-router-dom';

export default function StructuredData() {
  const location = useLocation();

  // The business entity itself lives once in index.html (same @id and details as the
  // static pages). Here we only add per-route breadcrumbs and services that point to it.
  const BUSINESS = { "@id": "https://liverpoolsplumber.co.uk/#business" };
  const schemas: any[] = [];

  // Breadcrumb per route
  const breadcrumbMap: Record<string, { name: string; item: string }[]> = {
    '/': [{ name: 'Home', item: 'https://liverpoolsplumber.co.uk/' }],
    '/about': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'About', item: 'https://liverpoolsplumber.co.uk/about' },
    ],
    '/services': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'All Services', item: 'https://liverpoolsplumber.co.uk/services' },
    ],
    '/plumbing': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Plumbing Services', item: 'https://liverpoolsplumber.co.uk/plumbing' },
    ],
    '/contact': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Contact', item: 'https://liverpoolsplumber.co.uk/contact' },
    ],
    '/faq': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'FAQ', item: 'https://liverpoolsplumber.co.uk/faq' },
    ],
    '/gallery': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Gallery', item: 'https://liverpoolsplumber.co.uk/gallery' },
    ],
    '/blog': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Blog', item: 'https://liverpoolsplumber.co.uk/blog' },
    ],
    '/service-areas': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Service Areas', item: 'https://liverpoolsplumber.co.uk/service-areas' },
    ],
  };

  const crumbs = breadcrumbMap[location.pathname];
  if (crumbs && crumbs.length > 1) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": crumb.name,
        "item": crumb.item,
      })),
    });
  }

  // Page-specific service schemas
  const serviceSchemas: Record<string, any> = {
    '/plumbing': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Plumbing Services Liverpool",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Liverpool" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "General domestic plumbing across Liverpool and Knowsley — leaks, taps, toilets, drains and showers.",
      "url": "https://liverpoolsplumber.co.uk/plumbing",
    },
  };

  const pageSchema = serviceSchemas[location.pathname];
  if (pageSchema) schemas.push(pageSchema);

  return (
    <>
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
