import {AnimatePresence, motion} from 'motion/react';
import {Calendar, Check, Globe, X} from 'lucide-react';
import type {Coach, SessionType} from '../types';
import {CoachVisual} from './EditorialVisuals';

interface CoachProfileModalProps {
  coach: Coach | null;
  onClose: () => void;
  onBookWithCoach: (coachId: string, sessionType: SessionType) => void;
}

export function CoachProfileModal({
  coach,
  onClose,
  onBookWithCoach,
}: CoachProfileModalProps) {
  return (
    <AnimatePresence>
      {coach && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1115]/45 p-4 backdrop-blur-xs sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#F3D8DF] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close coach profile"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3D8DF] bg-white/90 text-[#1F1115] transition-colors hover:bg-[#FFF0F3] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid md:grid-cols-12">
              <div className="md:col-span-5 bg-[#FFF5F7]">
                <CoachVisual
                  coach={coach}
                  className="aspect-[3/4] w-full md:h-full"
                />
              </div>

              <div className="p-6 sm:p-8 md:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9F1239]">
                  <span className="font-semibold">{coach.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{coach.yearsExperience} yrs experience</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    ${coach.priceMin}–${coach.priceMax} / hr
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-3xl font-medium text-[#1F1115]">
                  {coach.name}
                </h2>
                <p className="mt-1 text-sm text-[#6B4E56]">{coach.role}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[#F7E5EA] py-3 text-xs text-[#6B4E56]">
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-[#BE123C]" />
                    {coach.city}, {coach.country} ({coach.timezone})
                  </span>
                  <span>Languages: {coach.languages.join(', ')}</span>
                </div>

                <p className="mt-5 font-serif text-base italic leading-relaxed text-[#881337]">
                  “{coach.thesis}”
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#4A333A]">
                  {coach.bio}
                </p>

                <div className="mt-6">
                  <h3 className="font-sans text-xs font-semibold text-[#9F1239]">
                    Credentials &amp; Practice
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#4A333A]">
                    {coach.credentials.map((cred) => (
                      <li key={cred} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#BE123C]" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h3 className="font-sans text-xs font-semibold text-[#9F1239]">
                    Recent Client Outcomes
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#4A333A]">
                    {coach.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E11D48]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl border border-[#F5D0D8] bg-[#FFF5F7] p-4">
                  <p className="text-xs font-semibold text-[#9F1239]">
                    Weekly Mind Reset Focus
                  </p>
                  <p className="mt-1 text-sm text-[#4A333A]">
                    {coach.mindResetFocus}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onBookWithCoach(coach.id, 'discovery')}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#BE123C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9F1239] cursor-pointer"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book Discovery Call</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookWithCoach(coach.id, 'mind-reset')}
                    className="inline-flex flex-1 items-center justify-center rounded-lg border border-[#BE123C]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#9F1239] transition-colors hover:bg-[#FFF0F3] cursor-pointer"
                  >
                    Schedule Mind Reset
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
