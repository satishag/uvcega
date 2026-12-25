
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, CalendarDays, Newspaper } from 'lucide-react';

const BLOG_URL = 'https://uvcega.news.blog/';
const FEED_URL =
  'https://public-api.wordpress.com/rest/v1.1/sites/uvcega.news.blog/posts?number=3&fields=ID,title,URL,date,excerpt,featured_image';

type BlogPost = {
  ID: number;
  title: string;
  URL: string;
  date: string;
  excerpt: string;
  featured_image?: string | false;
};

const stripHtml = (html: string): string => {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').trim();
};

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const LatestBlogPosts = () => {
  const [posts, setPosts] = React.useState<BlogPost[] | null>(null);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    const controller = new AbortController();

    fetch(FEED_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setPosts((data.posts ?? []) as BlogPost[]))
      .catch((err) => {
        if (err.name !== 'AbortError') setFailed(true);
      });

    return () => controller.abort();
  }, []);

  // If the blog feed is unreachable, skip the section rather than show it broken.
  if (failed) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-alumni-navy">
              From Our Blog
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
              News, stories and updates from the UVCEGA community — straight from our blog.
            </p>
          </div>
          <Button variant="outline" asChild className="mt-4 md:mt-0 shrink-0">
            <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className="flex items-center">
              Visit Our Blog <ArrowRight size={16} className="ml-2" />
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {!posts
            ? // Loading skeletons while the feed is being fetched
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="overflow-hidden border-0 shadow-md">
                  <div className="aspect-[16/10] bg-gray-200 animate-pulse" />
                  <CardContent className="p-6 space-y-3">
                    <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
                    <div className="h-5 w-4/5 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-2/3 bg-gray-200 rounded animate-pulse" />
                  </CardContent>
                </Card>
              ))
            : posts.map((post) => (
                <Card
                  key={post.ID}
                  className="overflow-hidden hover-lift group border-0 shadow-md"
                >
                  <a
                    href={post.URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                      {typeof post.featured_image === 'string' && post.featured_image ? (
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-alumni-navy to-alumni-blue">
                          <Newspaper className="text-white/40" size={48} />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-2">
                        <CalendarDays size={14} />
                        <span>{formatDate(post.date)}</span>
                      </div>
                      <h3 className="font-semibold text-xl text-alumni-navy mb-2 group-hover:text-alumni-blue transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                        {stripHtml(post.excerpt)}
                      </p>
                      <span className="inline-flex items-center text-alumni-blue text-sm font-medium gap-1 group-hover:gap-2 transition-all">
                        Read More <ArrowRight size={16} />
                      </span>
                    </CardContent>
                  </a>
                </Card>
              ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogPosts;
