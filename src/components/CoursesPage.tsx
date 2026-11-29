import {Check, ChevronDown, ShoppingBag} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {ONLINE_COURSES} from '../data/platformData';
import type {CartItem, OnlineCourse, PageRoute} from '../types';

interface CoursesPageProps {
  cartCount: number;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onOpenCart: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function CoursesPage({
  cartCount,
  onAddToCart,
  onOpenCart,
  onNavigate,
}: CoursesPageProps) {
  const [formatFilter, setFormatFilter] = useState<
    'All' | 'Self-Paced' | 'Live Cohort'
  >('All');
  const [expandedCourseId, setExpandedCourseId] = useState<string>(
    ONLINE_COURSES[0].id,
  );
  const [enrolledId, setEnrolledId] = useState<string | null>(null);

  const filteredCourses = useMemo(() => {
    if (formatFilter === 'All') return ONLINE_COURSES;
    return ONLINE_COURSES.filter((c) => c.format === formatFilter);
  }, [formatFilter]);

  const handleEnroll = (course: OnlineCourse) => {
    onAddToCart({
      id: course.id,
      kind: 'course',
      title: course.title,
      subtitle: `${course.format} Course · ${course.duration}`,
      price: course.price,
    });
    setEnrolledId(course.id);
    setTimeout(() => {
      setEnrolledId((curr) => (curr === course.id ? null : curr));
    }, 1600);
  };

  return (
    <section className="min-h-[75vh] bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F3D8DF] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-[#9F1239]">
                Online Courses
              </span>
              <span aria-hidden="true" className="text-[#C8A3AE]">
                /
              </span>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="text-[#6B4E56] hover:text-[#9F1239] hover:underline cursor-pointer"
              >
                Switch to Digital Products
              </button>
            </div>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1F1115] sm:text-5xl text-balance">
              Structured academies for leadership, business, and mind mastery
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5C4149]">
              Self-paced and live cohort curricula taught directly by
              Qwintessence Of Life practitioners—designed for measurable weekly
              transformation.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 self-start rounded-lg border border-[#BE123C]/30 bg-[#FFF5F7] px-4 py-2.5 text-xs font-semibold text-[#9F1239] transition-colors hover:bg-[#FCE7EE] whitespace-nowrap cursor-pointer md:self-auto"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>

        {/* Format Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {(['All', 'Live Cohort', 'Self-Paced'] as const).map((fmt) => {
            const active = formatFilter === fmt;
            return (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormatFilter(fmt)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#BE123C] text-white'
                    : 'bg-[#FFF5F7] text-[#6B4E56] hover:bg-[#FCE7EE] hover:text-[#9F1239]'
                }`}
              >
                {fmt === 'All' ? 'All Courses' : fmt}
              </button>
            );
          })}
        </div>

        {/* Courses List */}
        <div className="mt-8 space-y-6">
          {filteredCourses.map((course) => {
            const isExpanded = expandedCourseId === course.id;
            const added = enrolledId === course.id;

            return (
              <article
                key={course.id}
                className="overflow-hidden rounded-2xl border border-[#F3D8DF] bg-[#FFF9FA]"
              >
                <div className="grid gap-6 bg-white p-6 sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B4E56]">
                      <span className="font-semibold text-[#9F1239]">
                        {course.discipline}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.format}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {course.lessonsCount} lessons
                      </span>
                    </div>

                    <h2 className="mt-2 font-serif text-2xl font-medium text-[#1F1115] sm:text-3xl">
                      {course.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#6B4E56]">
                      Led by {course.instructorName} · {course.level}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#4A333A]">
                      {course.description}
                    </p>

                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {course.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#4A333A]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BE123C]" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between border-t border-[#F7E5EA] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                    <div>
                      <p className="text-xs text-[#6B4E56]">Tuition</p>
                      <p className="mt-1 font-serif text-3xl font-medium tabular-nums text-[#1F1115]">
                        ${course.price}
                      </p>
                      <p className="mt-1 text-xs text-[#8E6D76]">
                        Includes lifetime recordings &amp; workbook PDFs
                      </p>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => handleEnroll(course)}
                        className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer ${
                          added
                            ? 'bg-[#881337]'
                            : 'bg-[#BE123C] hover:bg-[#9F1239]'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Added to Bag</span>
                          </>
                        ) : (
                          <span>Enroll Now · ${course.price}</span>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCourseId(isExpanded ? '' : course.id)
                        }
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#EBC6D0] bg-white px-4 py-2 text-xs font-semibold text-[#1F1115] hover:bg-[#FFF5F7] cursor-pointer"
                      >
                        <span>
                          {isExpanded ? 'Hide Syllabus' : 'Inspect Syllabus'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{opacity: 0, height: 0}}
                      animate={{opacity: 1, height: 'auto'}}
                      exit={{opacity: 0, height: 0}}
                      transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                      className="overflow-hidden border-t border-[#F3D8DF] bg-[#FFF5F7]"
                    >
                      <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
                        {course.modules.map((mod) => (
                          <div
                            key={mod.number}
                            className="rounded-xl border border-[#F3D8DF] bg-white p-4"
                          >
                            <div className="flex items-center justify-between text-xs text-[#9F1239]">
                              <span className="font-mono font-medium">
                                Module {mod.number}
                              </span>
                              <span className="tabular-nums text-[#6B4E56]">
                                {mod.duration}
                              </span>
                            </div>
                            <h3 className="mt-2 font-serif text-base font-medium text-[#1F1115]">
                              {mod.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#6B4E56]">
                              {mod.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
