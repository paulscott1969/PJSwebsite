import React, { useEffect, useState } from 'react';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import { pageData } from '@/lib/pageData';
import QuoteForm from '@/components/QuoteForm';

interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
}

const categoryColours: Record<string, string> = {
  Heating: 'bg-orange-100 text-orange-700',
  Boilers: 'bg-blue-100 text-blue-700',
  'Gas Safety': 'bg-green-100 text-green-700',
  Emergency: 'bg-red-100 text-red-700',
  Tips: 'bg-purple-100 text-purple-700',
};

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>(() => pageData().posts ?? []);
  const [loading, setLoading] = useState(() => !pageData().posts);

  useEffect(() => {
    fetch('/blogs/index.json')
      .then((res) => res.json())
      .then((data: BlogPost[]) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <SEO
        title="Plumbing and Heating Advice, Liverpool | PJS Plumbing"
        description="Plain advice from Paul Scott for Liverpool homeowners and landlords. Burst pipes, boilers, gas safety checks, and how to tell if an engineer is genuine."
        keywords="plumbing blog liverpool, heating advice knowsley, boiler tips merseyside, landlord gas safety advice, local plumber blog"
        canonical="https://liverpoolsplumber.co.uk/blog"
      />

      {/* Hero */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <h1 className="mb-6 text-5xl font-black tracking-tight text-gray-900 sm:text-6xl">
              Plumbing &amp; Heating Advice for Liverpool &amp; Knowsley Homeowners
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Straight-talking articles on plumbing, boilers, and heating — written for Liverpool homeowners and landlords. No jargon, no fluff.
            </p>
          </div>
        </div>
      </section>

      {/* Quote form, directly under the hero */}
      <QuoteForm source="blog" />

      {/* Blog cards */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="flex justify-center py-24">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent shadow-lg" />
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Link
                  key={i}
                  to={`/blog/${post.slug}`}
                  className="group relative flex flex-col rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:scale-[1.02]"
                >
                  <div className="mb-6 mt-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        categoryColours[post.category] ?? 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <Tag className="h-3 w-3" />
                      {post.category}
                    </span>
                  </div>

                  <h2 className="mb-3 text-xl font-black leading-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="mb-auto text-sm text-gray-600 leading-relaxed">
                    {post.description}
                  </p>

                  <div className="mt-8 flex items-center gap-3 text-xs font-bold text-gray-400">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{post.readTime}</span>
                    <span className="ml-auto flex items-center gap-1 text-blue-600">
                      Read article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-16 rounded-3xl bg-blue-50 p-10 text-center">
            <h3 className="mb-3 text-2xl font-black text-gray-900">Got a plumbing question?</h3>
            <p className="mb-6 text-gray-600">
              Don&apos;t wait for the article. Call Paul directly and get an honest answer on the spot.
            </p>
            <a
              href="tel:01514402614"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition-all hover:bg-blue-700 active:scale-95"
            >
              Call Paul — 0151 440 2614
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
