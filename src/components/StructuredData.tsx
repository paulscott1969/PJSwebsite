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
    '/boiler-repair-servicing': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Boiler Repair & Servicing', item: 'https://liverpoolsplumber.co.uk/boiler-repair-servicing' },
    ],
    '/emergency-plumber-liverpool': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Emergency Plumber Liverpool', item: 'https://liverpoolsplumber.co.uk/emergency-plumber-liverpool' },
    ],
    '/emergency-plumber-huyton': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Emergency Plumber Huyton', item: 'https://liverpoolsplumber.co.uk/emergency-plumber-huyton' },
    ],
    '/emergency-plumber-prescot': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Emergency Plumber Prescot', item: 'https://liverpoolsplumber.co.uk/emergency-plumber-prescot' },
    ],
    '/boiler-repair-knowsley': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Boiler Repair Knowsley', item: 'https://liverpoolsplumber.co.uk/boiler-repair-knowsley' },
    ],
    '/boiler-repair-huyton': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Boiler Repair Huyton', item: 'https://liverpoolsplumber.co.uk/boiler-repair-huyton' },
    ],
    '/heating': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Central Heating', item: 'https://liverpoolsplumber.co.uk/heating' },
    ],
    '/plumbing': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Plumbing Services', item: 'https://liverpoolsplumber.co.uk/plumbing' },
    ],
    '/gas-safety-certificate-liverpool': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Gas Safety Certificates', item: 'https://liverpoolsplumber.co.uk/gas-safety-certificate-liverpool' },
    ],
    '/contact': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'Contact', item: 'https://liverpoolsplumber.co.uk/contact' },
    ],
    '/faq': [
      { name: 'Home', item: 'https://liverpoolsplumber.co.uk/' },
      { name: 'FAQ', item: 'https://liverpoolsplumber.co.uk/faq' },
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
    '/boiler-repair-servicing': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Boiler Repair & Servicing Liverpool",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Liverpool" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "Gas Safe boiler repair and annual servicing across Liverpool and Knowsley by Paul Scott (Reg #221708). Same-day repair where possible, honest pricing.",
      "url": "https://liverpoolsplumber.co.uk/boiler-repair-servicing",
    },
    '/emergency-plumber-liverpool': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Emergency Plumber Liverpool",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Liverpool" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "Emergency plumbing service across Liverpool and Knowsley. Burst pipes, leaks, flooding — Paul responds fast.",
      "url": "https://liverpoolsplumber.co.uk/emergency-plumber-liverpool",
    },
    '/emergency-plumber-huyton': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Emergency Plumber Huyton",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Huyton" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "Emergency plumbing in Huyton and Knowsley. Burst pipes, leaks, flooding. Gas Safe registered, fast local response.",
      "url": "https://liverpoolsplumber.co.uk/emergency-plumber-huyton",
    },
    '/emergency-plumber-prescot': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Emergency Plumber Prescot",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Prescot" },
        { "@type": "City", "name": "Rainhill" },
        { "@type": "City", "name": "Whiston" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "Emergency plumbing in Prescot, Rainhill, Whiston and Knowsley. Gas Safe registered, fast local response.",
      "url": "https://liverpoolsplumber.co.uk/emergency-plumber-prescot",
    },
    '/boiler-repair-knowsley': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Boiler Repair Knowsley",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Knowsley" },
        { "@type": "City", "name": "Huyton" },
        { "@type": "City", "name": "Prescot" },
        { "@type": "City", "name": "Kirkby" },
        { "@type": "City", "name": "Halewood" },
      ],
      "description": "Boiler repair and servicing across Knowsley by Gas Safe engineer Paul Scott (Reg #221708). 40 years experience, same-day repair where possible.",
      "url": "https://liverpoolsplumber.co.uk/boiler-repair-knowsley",
    },
    '/boiler-repair-huyton': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Boiler Repair Huyton",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Huyton" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "Boiler repair and servicing in Huyton by local Gas Safe engineer Paul Scott (Reg #221708). Same-day repair where possible, honest pricing.",
      "url": "https://liverpoolsplumber.co.uk/boiler-repair-huyton",
    },
    '/heating': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Central Heating Installation & Repair Liverpool",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Liverpool" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "Central heating installation, repairs, powerflushing, and radiator fitting across Liverpool and Knowsley.",
      "url": "https://liverpoolsplumber.co.uk/heating",
    },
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
    '/gas-safety-certificate-liverpool': {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Gas Safety Certificate Liverpool",
      "provider": BUSINESS,
      "areaServed": [
        { "@type": "City", "name": "Liverpool" },
        { "@type": "City", "name": "Knowsley" },
      ],
      "description": "CP12 gas safety certificates for landlords across Liverpool and Knowsley. Gas Safe registered, same-day certificate.",
      "url": "https://liverpoolsplumber.co.uk/gas-safety-certificate-liverpool",
    },
    '/faq': {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is PJS Plumbing Gas Safe registered?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Paul Scott is Gas Safe registered under number 221708. You can verify this on the Gas Safe Register website. He carries his Gas Safe ID card on every job and is happy to show it when he arrives."
          }
        },
        {
          "@type": "Question",
          "name": "What areas do you cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "I cover Liverpool, Knowsley, Huyton, Prescot, Whiston, Rainhill, Kirkby, Halewood, St Helens, and most of Merseyside. If you're not sure, give me a ring on 0151 440 2614 and I'll let you know."
          }
        },
        {
          "@type": "Question",
          "name": "Do you do emergency callouts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. I come out for burst pipes, major leaks and boiler breakdowns across Liverpool and Knowsley. Call 0151 440 2614 and you'll speak to me directly, not a call centre. If you smell gas, ring the National Gas Emergency Service on 0800 111 999 first."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly can you get to me?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For emergencies, I aim to be with you within the hour if I'm not already on another emergency. For booked jobs, I give you a specific time slot — none of this 'between 9 and 5' rubbish."
          }
        },
        {
          "@type": "Question",
          "name": "Do you install and repair boilers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. I repair all makes and models and install new boilers. I'll talk you through your options honestly — I won't push an expensive boiler if a repair will sort it. I'm Gas Safe registered (221708) so all gas work is done legally and safely."
          }
        },
        {
          "@type": "Question",
          "name": "Can you provide a Gas Safety Certificate for my rental property?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. I carry out CP12 gas safety inspections for landlords across Liverpool and Knowsley. I'll check all your gas appliances, issue the certificate on the day, and give you a copy for your records. Turnaround is fast — usually within a few days of booking."
          }
        },
        {
          "@type": "Question",
          "name": "How do I get a quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Call me on 0151 440 2614 or fill in the form on the contact page. For small jobs like a leaky tap or toilet repair, I can often price it over the phone. For bigger work like a boiler install, I'll come out and give you a free, no-obligation quote."
          }
        },
        {
          "@type": "Question",
          "name": "Do you work weekends?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. I work seven days a week when needed. Emergencies don't wait for Monday, and I know a lot of people find it easier to have work done at the weekend. Just call and I'll fit you in."
          }
        },
        {
          "@type": "Question",
          "name": "What's your callout process?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You call me, I answer (or call you back within minutes). We have a quick chat about the problem. If I need to come out, I give you a time and I stick to it. I diagnose the issue, tell you the cost upfront, and only start work once you've agreed. No surprises."
          }
        },
        {
          "@type": "Question",
          "name": "Are you insured?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. I carry full public liability insurance. In 40 years I've rarely needed it, but it's there for your peace of mind and mine. I'm happy to provide proof if you need it."
          }
        }
      ]
    }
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
