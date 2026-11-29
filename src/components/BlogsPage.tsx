import {ArrowLeft, ArrowRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {BLOG_POSTS, COACHES} from '../data/platformData';
import type {BlogPost, CoachingDiscipline, Coach, PageRoute} from '../types';

interface BlogsPageProps {
  onSelectCoach: (coach: Coach) => void;
  onNavigate: (page: PageRoute) => void;
}

const CATEGORIES: Array<'All' | CoachingDiscipline> = [
  'All',
  'Life',
  'Personal Development',
  'Business',
  'Leadership',
];

export function BlogsPage({onSelectCoach, onNavigate}: BlogsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | CoachingDiscipline
  >('All');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const openAuthorProfile = (authorId: string) => {
    const coach = COACHES.find((c) => c.id === authorId);
    if (coach) onSelectCoach(coach);
  };

  return (
    <section className="min-h-[75vh] bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatePresence mode="wait">
          {activeArticle ? (
            <motion.article
              key={activeArticle.id}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="mx-auto max-w-3xl"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#9F1239] hover:underline cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to all essays
              </button>

              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-[#6B4E56]">
                <span className="font-semibold text-[#9F1239]">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h1 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1115] sm:text-5xl text-balance">
                {activeArticle.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[#5C4149]">
                {activeArticle.subtitle}
              </p>

              <div className="mt-6 flex items-center justify-between border-y border-[#F3D8DF] py-4 text-sm">
                <button
                  type="button"
                  onClick={() => openAuthorProfile(activeArticle.authorId)}
                  className="font-medium text-[#1F1115] hover:text-[#9F1239] cursor-pointer"
                >
                  By {activeArticle.authorName}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="text-xs font-semibold text-[#BE123C] hover:underline cursor-pointer"
                >
                  Book a session with {activeArticle.authorName.split(' ')[0]}
                </button>
              </div>

              <div className="mt-8 space-y-6 text-base leading-[1.78] text-[#352329]">
                {activeArticle.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-[#F5D0D8] bg-[#FFF5F7] p-6">
                <h2 className="font-serif text-xl font-medium text-[#9F1239]">
                  Key Reflections
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#352329]">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BE123C]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ) : (
            <motion.div
              key="blog-list"
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            >
              <div className="flex flex-col justify-between gap-6 border-b border-[#F3D8DF] pb-8 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#9F1239]">
                    The Qwintessence Of Life Journal
                  </p>
                  <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1F1115] sm:text-5xl text-balance">
                    Essays on clarity, steady leadership, and intentional life
                    design
                  </h1>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#BE123C] text-white'
                            : 'bg-[#FFF5F7] text-[#6B4E56] hover:bg-[#FCE7EE] hover:text-[#9F1239]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lead Feature Essay */}
              {filteredPosts.length > 0 && (
                <div className="mt-10 rounded-2xl border border-[#F3D8DF] bg-[#FFF5F7] p-7 sm:p-10">
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B4E56]">
                        <span className="font-semibold text-[#9F1239]">
                          {filteredPosts[0].category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{filteredPosts[0].publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{filteredPosts[0].readTime}</span>
                      </div>
                      <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1115] sm:text-4xl">
                        {filteredPosts[0].title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#4A333A]">
                        {filteredPosts[0].excerpt}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between gap-4 border-t border-[#F3D8DF] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                      <div>
                        <p className="text-xs text-[#6B4E56]">Written by</p>
                        <button
                          type="button"
                          onClick={() =>
                            openAuthorProfile(filteredPosts[0].authorId)
                          }
                          className="mt-0.5 font-serif text-lg font-medium text-[#1F1115] hover:text-[#9F1239] cursor-pointer"
                        >
                          {filteredPosts[0].authorName}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(filteredPosts[0])}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#BE123C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239] cursor-pointer"
                      >
                        <span>Read Essay</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Remaining Essays Grid */}
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {filteredPosts.slice(1).map((post) => (
                  <article
                    key={post.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#F3D8DF] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BE123C]/40"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B4E56]">
                        <span className="font-semibold text-[#9F1239]">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#1F1115]">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5C4149]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#F7E5EA] pt-4">
                      <button
                        type="button"
                        onClick={() => openAuthorProfile(post.authorId)}
                        className="text-xs font-medium text-[#6B4E56] hover:text-[#9F1239] cursor-pointer"
                      >
                        By {post.authorName}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(post)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C] hover:underline cursor-pointer"
                      >
                        <span>Read Essay</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
