import {ArrowRight, Search, SlidersHorizontal} from 'lucide-react';
import {motion} from 'motion/react';
import {useMemo, useRef, useState} from 'react';
import {COACHES, HERO_IMAGE} from '../data/platformData';
import type {
  Coach,
  CoachingDiscipline,
  PageRoute,
  SessionType,
} from '../types';
import {CoachVisual} from './EditorialVisuals';

interface CoachDirectoryPageProps {
  onSelectCoach: (coach: Coach) => void;
  onBookWithCoach: (coachId: string, sessionType: SessionType) => void;
  onNavigate: (page: PageRoute) => void;
}

const DISCIPLINES: Array<'All' | CoachingDiscipline> = [
  'All',
  'Life',
  'Personal Development',
  'Business',
  'Leadership',
];

const EXPERIENCE_RANGES = [
  {id: 'all', label: 'Any experience'},
  {id: '5-9', label: '5–9 years'},
  {id: '10-14', label: '10–14 years'},
  {id: '15+', label: '15+ years'},
] as const;

const PRICE_RANGES = [
  {id: 'all', label: 'Any price range'},
  {id: '100-199', label: '$100–$199 / hr'},
  {id: '200-299', label: '$200–$299 / hr'},
  {id: '300+', label: '$300+ / hr'},
] as const;

const PILLARS: Array<{
  num: string;
  discipline: CoachingDiscipline;
  title: string;
  desc: string;
}> = [
  {
    num: '01',
    discipline: 'Life',
    title: 'Life Coaching',
    desc: 'Crossroads, relocation, and building daily rhythms that fit who you are becoming.',
  },
  {
    num: '02',
    discipline: 'Personal Development',
    title: 'Personal Development',
    desc: 'Sustainable habits, emotional steadiness, and weekly cognitive mind resets.',
  },
  {
    num: '03',
    discipline: 'Business',
    title: 'Business Strategy',
    desc: 'Offer clarity, calm revenue architecture, and founder capacity systems.',
  },
  {
    num: '04',
    discipline: 'Leadership',
    title: 'Executive Leadership',
    desc: 'Board presence, high-stakes decision making, and unhurried team alignment.',
  },
];

export function CoachDirectoryPage({
  onSelectCoach,
  onBookWithCoach,
  onNavigate,
}: CoachDirectoryPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<
    'All' | CoachingDiscipline
  >('All');
  const [experienceFilter, setExperienceFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<string>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [heroImgError, setHeroImgError] = useState(false);

  const directoryRef = useRef<HTMLElement>(null);

  const countries = useMemo(
    () => Array.from(new Set(COACHES.map((c) => c.country))).sort(),
    [],
  );

  const filteredCoaches = useMemo(() => {
    return COACHES.filter((coach) => {
      if (
        selectedDiscipline !== 'All' &&
        coach.discipline !== selectedDiscipline &&
        !coach.secondaryDisciplines.includes(selectedDiscipline)
      ) {
        return false;
      }

      if (experienceFilter === '5-9' && (coach.yearsExperience < 5 || coach.yearsExperience > 9)) {
        return false;
      }
      if (
        experienceFilter === '10-14' &&
        (coach.yearsExperience < 10 || coach.yearsExperience > 14)
      ) {
        return false;
      }
      if (experienceFilter === '15+' && coach.yearsExperience < 15) {
        return false;
      }

      if (priceFilter === '100-199' && coach.priceMin >= 200) {
        return false;
      }
      if (
        priceFilter === '200-299' &&
        (coach.priceMax < 200 || coach.priceMin >= 300)
      ) {
        return false;
      }
      if (priceFilter === '300+' && coach.priceMax < 300) {
        return false;
      }

      if (countryFilter !== 'all' && coach.country !== countryFilter) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack =
          `${coach.name} ${coach.role} ${coach.country} ${coach.city} ${coach.discipline} ${coach.thesis}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    selectedDiscipline,
    experienceFilter,
    priceFilter,
    countryFilter,
    searchQuery,
  ]);

  const hasActiveFilters =
    selectedDiscipline !== 'All' ||
    experienceFilter !== 'all' ||
    priceFilter !== 'all' ||
    countryFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDiscipline('All');
    setExperienceFilter('all');
    setPriceFilter('all');
    setCountryFilter('all');
  };

  const jumpToDiscipline = (discipline: CoachingDiscipline) => {
    setSelectedDiscipline(discipline);
    directoryRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#F3D8DF] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-medium tracking-wide text-[#9F1239]">
                Life · Personal Development · Business · Leadership
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#1F1115] text-balance">
                Clarity for the life and leadership ahead.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C4149]">
                Find an accredited coach matched to your experience expectations,
                investment range, and preferred country—or step into a weekly
                mind reset to reclaim quiet focus.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#BE123C] px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#9F1239] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    directoryRef.current?.scrollIntoView({behavior: 'smooth'})
                  }
                  className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-[#9F1239] underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
                >
                  Browse Coaches
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, scale: 0.985}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-6"
            >
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#F3D8DF] bg-[#FFF5F7]">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Sunlit minimalist coaching studio with blush pink armchair and deep crimson ceramic vessel"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="aspect-[16/10] w-full object-cover lg:h-full lg:aspect-auto"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-gradient-to-br from-[#FFF1F4] to-[#FCE4EC] p-8 text-center">
                    <p className="font-serif text-2xl text-[#9F1239]">
                      Qwintessence Of Life
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* 4-Column Discipline Strip */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => (
              <button
                key={pillar.num}
                type="button"
                onClick={() => jumpToDiscipline(pillar.discipline)}
                className="group flex flex-col justify-between rounded-xl border border-[#F3D8DF] bg-[#FFF9FA] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/40 hover:bg-white cursor-pointer"
              >
                <div>
                  <span className="font-mono text-xs text-[#BE123C]">
                    {pillar.num}.
                  </span>
                  <h2 className="mt-2 font-serif text-lg font-medium text-[#1F1115] group-hover:text-[#9F1239]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B4E56]">
                    {pillar.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#BE123C]">
                  Filter coaches
                  <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Coach Finder Directory */}
      <section ref={directoryRef} className="bg-[#FFF5F7]/70 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#9F1239]">
                Global Practitioner Directory
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1F1115] sm:text-4xl">
                Find the right coach for your chapter
              </h2>
            </div>
            <p className="text-sm tabular-nums text-[#6B4E56]">
              Showing {filteredCoaches.length} of {COACHES.length} coaches
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mt-8 rounded-2xl border border-[#F3D8DF] bg-white p-5">
            <div className="flex flex-wrap items-center gap-2 border-b border-[#F7E5EA] pb-4">
              {DISCIPLINES.map((discipline) => {
                const active = selectedDiscipline === discipline;
                return (
                  <button
                    key={discipline}
                    type="button"
                    onClick={() => setSelectedDiscipline(discipline)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#BE123C] text-white'
                        : 'bg-[#FFF5F7] text-[#6B4E56] hover:bg-[#FCE7EE] hover:text-[#9F1239]'
                    }`}
                  >
                    {discipline === 'All' ? 'All Disciplines' : discipline}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A7A83]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, city, or focus..."
                  aria-label="Search coaches"
                  className="w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] py-2 pl-9 pr-3 text-sm text-[#1F1115] placeholder:text-[#9A7A83] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <select
                  aria-label="Filter by years of experience"
                  value={experienceFilter}
                  onChange={(e) => setExperienceFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3 py-2 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none cursor-pointer"
                >
                  {EXPERIENCE_RANGES.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <select
                  aria-label="Filter by price range"
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3 py-2 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none cursor-pointer"
                >
                  {PRICE_RANGES.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Filter by country of residence"
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3 py-2 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none cursor-pointer"
                >
                  <option value="all">All countries</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="shrink-0 rounded-lg border border-[#EBC6D0] px-3 py-2 text-xs font-medium text-[#9F1239] hover:bg-[#FFF0F3] whitespace-nowrap cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Coaches Grid */}
          {filteredCoaches.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#F3D8DF] bg-white p-12 text-center">
              <SlidersHorizontal className="mx-auto h-7 w-7 text-[#BE123C]" />
              <h3 className="mt-4 font-serif text-xl text-[#1F1115]">
                No coaches match those exact filters
              </h3>
              <p className="mt-2 text-sm text-[#6B4E56]">
                Try widening your price range, experience tier, or country of
                residence.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-lg bg-[#BE123C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9F1239] cursor-pointer"
              >
                Show All Coaches
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredCoaches.map((coach, idx) => (
                <motion.article
                  key={coach.id}
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#F3D8DF] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BE123C]/35"
                >
                  <button
                    type="button"
                    onClick={() => onSelectCoach(coach)}
                    className="block w-full text-left cursor-pointer"
                  >
                    <CoachVisual
                      coach={coach}
                      className="aspect-[3/4] w-full"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B4E56]">
                      <span className="font-semibold text-[#9F1239]">
                        {coach.discipline}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {coach.yearsExperience} yrs exp
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{coach.country}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#1F1115]">
                      {coach.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#6B4E56]">{coach.role}</p>

                    <p className="mt-3 text-sm leading-relaxed text-[#4A333A]">
                      {coach.thesis}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#F7E5EA] pt-4 text-xs text-[#6B4E56]">
                      <span>Investment</span>
                      <span className="font-semibold tabular-nums text-[#1F1115]">
                        ${coach.priceMin}–${coach.priceMax} / hr
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectCoach(coach)}
                        className="flex-1 rounded-lg border border-[#EBC6D0] bg-white px-3 py-2 text-xs font-semibold text-[#1F1115] transition-colors hover:border-[#BE123C]/40 hover:bg-[#FFF5F7] whitespace-nowrap cursor-pointer"
                      >
                        View Profile
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookWithCoach(coach.id, 'discovery')}
                        className="flex-1 rounded-lg bg-[#BE123C] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap cursor-pointer"
                      >
                        Book Call
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Crimson & White Weekly Mind Reset Spotlight */}
      <section className="bg-[#9F1239] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#FBCFE8]">
                Signature Weekly Practice
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-white text-balance sm:text-4xl">
                Weekly Mind Reset Sessions for sustained calm and precision.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FFE4EC]">
                Forty-five minutes with your matched coach to offload open
                mental loops, decompress somatic tension, and lock in three
                grounded priorities before Monday begins.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookWithCoach(COACHES[2].id, 'mind-reset')}
                  className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#9F1239] transition-colors hover:bg-[#FFF0F3] whitespace-nowrap cursor-pointer"
                >
                  Schedule Mind Reset
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('communities')}
                  className="text-sm font-medium text-[#FFE4EC] underline-offset-4 hover:text-white hover:underline whitespace-nowrap cursor-pointer"
                >
                  Explore Upcoming Communities
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {(
                [
                  {
                    page: 'courses',
                    title: 'Online Courses',
                    sub: '4 structured academies',
                  },
                  {
                    page: 'products',
                    title: 'Digital Products',
                    sub: 'Workbooks, OS & audio',
                  },
                  {
                    page: 'blogs',
                    title: 'Editorial Blogs',
                    sub: 'Essays on clarity & craft',
                  },
                  {
                    page: 'events',
                    title: 'Upcoming Events',
                    sub: 'Live salons & retreats',
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => {
                    onNavigate(item.page);
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className="group rounded-xl border border-white/20 bg-white/10 p-5 text-left transition-colors hover:bg-white hover:text-[#1F1115] cursor-pointer"
                >
                  <p className="font-serif text-lg font-medium">{item.title}</p>
                  <p className="mt-1 text-xs opacity-80 group-hover:text-[#6B4E56]">
                    {item.sub}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
