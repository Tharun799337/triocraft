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
        <h1 className="text-3xl font-display font-extrabold text-forest">
          Article Not Found
        </h1>
        <p className="text-muted">
          The blog article you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sage-ink hover:text-sage-ink"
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
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-forest transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Articles</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted">
            <span className="px-2.5 py-1 rounded-full bg-sage-tint text-sage-ink font-semibold">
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

          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-forest leading-tight">
            {post.title}
          </h1>
        </header>

        <div className="space-y-5 text-base text-forest leading-relaxed border-t border-line pt-8">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-muted">
            Need help building or promoting a similar system?
          </p>
          <Link
            to="/contact"
            className="btn-brand px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </>
  );
};
