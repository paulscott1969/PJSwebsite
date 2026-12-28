import React from 'react';
import SEO from '@/components/SEO';
import SiteLink from '@/components/SiteLink';

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="This page has moved or never existed." noindex />
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="mb-6 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">That page isn't here</h1>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-gray-600">
            It may have moved. Everything Paul does is listed at the bottom of this page, or you can ring him.
          </p>
          <a href="tel:01514402614" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition-all hover:bg-blue-700 active:scale-95">
            Call Paul on 0151 440 2614
          </a>
          <p className="mt-8">
            <SiteLink to="/" className="font-bold text-blue-600 hover:underline">Go to the homepage</SiteLink>
          </p>
        </div>
      </section>
    </>
  );
}
