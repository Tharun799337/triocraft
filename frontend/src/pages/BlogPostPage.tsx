import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogs';
import { SEO } from '../components/SEO';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug || p.id === slug);

  if (!post) {
    return (
      <div className="py-24 max-w-3xl mx-auto px-4 text-center space-y-6">
        <h1 className="text-3xl font-display font-extrabold text-[#1a1f22]">
          Article Not Found
        </h1>
        <p className="text-slate-600">
          The blog article you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog</span>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={`${post.title} | TrioCraft Blog`} description={post.summary || post.content[0]} />

      <article className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 hover:text-[#1a1f22] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Articles</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
            <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-semibold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#1a1f22] leading-tight">
            {post.title}
          </h1>
        </header>

        <div className="space-y-5 text-base text-slate-700 leading-relaxed border-t border-slate-200 pt-8">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-600">
            Need help building or promoting a similar system?
          </p>
          <Link
            to="/contact"
            className="btn-raiseup-gold px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </>
  );
};
