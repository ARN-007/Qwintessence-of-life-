import {ArrowRight, Check, CheckCircle2, Users, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {UPCOMING_COMMUNITIES} from '../data/platformData';
import type {CoachingDiscipline, CommunityCircle} from '../types';

interface CommunitiesPageProps {
  joinedCircleIds: string[];
  onJoinCircle: (circleId: string) => void;
}

const FOCUS_FILTERS: Array<'All' | CoachingDiscipline> = [
  'All',
  'Life',
  'Personal Development',
  'Business',
  'Leadership',
];

export function CommunitiesPage({
  joinedCircleIds,
  onJoinCircle,
}: CommunitiesPageProps) {
  const [focusFilter, setFocusFilter] = useState<'All' | CoachingDiscipline>(
    'All',
  );
  const [activeCircle, setActiveCircle] = useState<CommunityCircle | null>(
    null,
  );
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberGoal, setMemberGoal] = useState('');
  const [error, setError] = useState('');

  const filteredCircles = useMemo(() => {
    if (focusFilter === 'All') return UPCOMING_COMMUNITIES;
    return UPCOMING_COMMUNITIES.filter((c) => c.focus === focusFilter);
  }, [focusFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCircle) return;
    if (!memberName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(memberEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onJoinCircle(activeCircle.id);
    setActiveCircle(null);
    setMemberName('');
    setMemberEmail('');
    setMemberGoal('');
  };

  return (
    <section className="min-h-[75vh] bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl border border-[#F3D8DF] bg-[#FFF5F7] p-7 sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9F1239]">
              Upcoming Peer Circles · Networking &amp; Rising Together
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1F1115] sm:text-5xl text-balance">
              Intimate communities built for steady, shared growth
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5C4149]">
              No noisy feeds or performative networking. Each upcoming
              Qwintessence Of Life circle pairs curated peers with an accredited
              coach to rise together through structured accountability and
              candid dialogue.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {FOCUS_FILTERS.map((focus) => {
              const active = focusFilter === focus;
              return (
                <button
                  key={focus}
                  type="button"
                  onClick={() => setFocusFilter(focus)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#BE123C] text-white'
                      : 'border border-[#F3D8DF] bg-white text-[#6B4E56] hover:bg-[#FFF0F3] hover:text-[#9F1239]'
                  }`}
                >
                  {focus === 'All' ? 'All Circles' : focus}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filteredCircles.map((circle) => {
            const joined = joinedCircleIds.includes(circle.id);
            const waitlistDisplay = circle.waitlistCount + (joined ? 1 : 0);

            return (
              <article
                key={circle.id}
                className="flex flex-col justify-between rounded-2xl border border-[#F3D8DF] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BE123C]/40"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#9F1239]">
                      {circle.focus} · {circle.launchWindow}
                    </span>
                    <span className="tabular-nums text-[#6B4E56]">
                      {waitlistDisplay} / {circle.memberLimit} spots requested
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-medium text-[#1F1115]">
                    {circle.name}
                  </h2>
                  <p className="mt-1 text-xs text-[#6B4E56]">
                    Hosted by {circle.hostName} · {circle.cadence}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A333A]">
                    {circle.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#F7E5EA] pt-4 text-xs text-[#4A333A]">
                    {circle.pillars.map((pillar) => (
                      <li key={pillar} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BE123C]" />
                        <span>{pillar}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#F7E5EA] pt-5">
                  <div>
                    <span className="font-serif text-xl font-medium tabular-nums text-[#1F1115]">
                      ${circle.monthlyDues}
                    </span>
                    <span className="text-xs text-[#6B4E56]"> / month</span>
                  </div>

                  {joined ? (
                    <div className="inline-flex items-center gap-2 rounded-lg border border-[#BE123C]/30 bg-[#FFF0F3] px-4 py-2 text-xs font-semibold text-[#9F1239]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>On Priority Waitlist</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setActiveCircle(circle);
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#BE123C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap cursor-pointer"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>Join Circle Waitlist</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Join Circle Waitlist Modal */}
      <AnimatePresence>
        {activeCircle && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1115]/45 p-4 backdrop-blur-xs"
            onClick={() => setActiveCircle(null)}
          >
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 8}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-[#F3D8DF] bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveCircle(null)}
                aria-label="Close waitlist form"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#6B4E56] hover:bg-[#FFF0F3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold text-[#9F1239]">
                {activeCircle.launchWindow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1F1115]">
                {activeCircle.name}
              </h2>
              <p className="mt-1 text-xs text-[#6B4E56]">
                Hosted by {activeCircle.hostName} · ${activeCircle.monthlyDues}
                /mo upon launch
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="circle-name"
                    className="block text-xs font-medium text-[#6B4E56]"
                  >
                    Full Name
                  </label>
                  <input
                    id="circle-name"
                    type="text"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    placeholder="Maya Chen"
                    className="mt-1.5 w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3.5 py-2 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="circle-email"
                    className="block text-xs font-medium text-[#6B4E56]"
                  >
                    Email Address
                  </label>
                  <input
                    id="circle-email"
                    type="email"
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    placeholder="maya@company.com"
                    className="mt-1.5 w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3.5 py-2 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="circle-goal"
                    className="block text-xs font-medium text-[#6B4E56]"
                  >
                    What are you building or navigating in 2027?
                  </label>
                  <textarea
                    id="circle-goal"
                    rows={3}
                    value={memberGoal}
                    onChange={(e) => setMemberGoal(e.target.value)}
                    placeholder="Share a brief note for peer matching..."
                    className="mt-1.5 w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3.5 py-2 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-[#BE123C]">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#BE123C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#9F1239] cursor-pointer"
                >
                  Request Priority Invitation
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
