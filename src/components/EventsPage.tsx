import {Calendar, CheckCircle2, MapPin, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {UPCOMING_EVENTS} from '../data/platformData';
import type {CoachingEvent} from '../types';

interface EventsPageProps {
  reservedEventIds: string[];
  onReserveEvent: (eventId: string) => void;
}

const EVENT_TYPES: Array<'All' | CoachingEvent['type']> = [
  'All',
  'Workshop',
  'Leadership Salon',
  'Retreat',
];

export function EventsPage({
  reservedEventIds,
  onReserveEvent,
}: EventsPageProps) {
  const [selectedType, setSelectedType] = useState<
    'All' | CoachingEvent['type']
  >('All');
  const [rsvpEvent, setRsvpEvent] = useState<CoachingEvent | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [error, setError] = useState('');

  const filteredEvents = useMemo(() => {
    if (selectedType === 'All') return UPCOMING_EVENTS;
    return UPCOMING_EVENTS.filter((e) => e.type === selectedType);
  }, [selectedType]);

  const handleConfirmRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpEvent) return;
    if (!guestName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setError('Please provide a valid email address for your event pass.');
      return;
    }
    setError('');
    onReserveEvent(rsvpEvent.id);
    setRsvpEvent(null);
    setGuestName('');
    setGuestEmail('');
  };

  return (
    <section className="min-h-[75vh] bg-[#FFF9FA] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F3D8DF] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#9F1239]">
              Live Workshops, Salons &amp; Retreats
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1F1115] sm:text-5xl text-balance">
              Upcoming events for reflection and connection
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5C4149]">
              Gather online for Sunday Mind Resets or join intimate in-person
              leadership salons across Paris, New York, and Lisbon.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {EVENT_TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#BE123C] text-white'
                      : 'border border-[#F3D8DF] bg-white text-[#6B4E56] hover:bg-[#FFF0F3] hover:text-[#9F1239]'
                  }`}
                >
                  {type === 'All' ? 'All Events' : type}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-5">
          {filteredEvents.map((ev) => {
            const isReserved = reservedEventIds.includes(ev.id);
            const remaining = Math.max(
              0,
              ev.seatsLeft - (isReserved ? 1 : 0),
            );

            return (
              <article
                key={ev.id}
                className="grid gap-6 rounded-2xl border border-[#F3D8DF] bg-white p-6 transition-all duration-200 hover:border-[#BE123C]/40 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-3">
                  <p className="text-xs font-semibold text-[#9F1239]">
                    {ev.type}
                  </p>
                  <p className="mt-1.5 font-serif text-xl font-medium text-[#1F1115]">
                    {ev.date}
                  </p>
                  <p className="mt-1 text-xs tabular-nums text-[#6B4E56]">
                    {ev.time}
                  </p>
                </div>

                <div className="border-t border-[#F7E5EA] pt-4 lg:col-span-6 lg:border-t-0 lg:border-x lg:px-8 lg:py-0">
                  <h2 className="font-serif text-2xl font-medium text-[#1F1115]">
                    {ev.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4149]">
                    {ev.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B4E56]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#BE123C]" />
                      {ev.location}
                    </span>
                    <span>Hosted by {ev.hostName}</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 lg:col-span-3 lg:items-end lg:text-right">
                  <div>
                    <p className="font-serif text-2xl font-medium tabular-nums text-[#1F1115]">
                      {ev.price === 0 ? 'Complimentary' : `$${ev.price}`}
                    </p>
                    <p className="mt-0.5 text-xs tabular-nums text-[#6B4E56]">
                      {remaining} seats remaining
                    </p>
                  </div>

                  {isReserved ? (
                    <div className="inline-flex items-center gap-2 rounded-lg border border-[#BE123C]/30 bg-[#FFF0F3] px-4 py-2 text-xs font-semibold text-[#9F1239]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Seat Reserved</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setError('');
                        setRsvpEvent(ev);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#BE123C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9F1239] whitespace-nowrap cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Reserve Seat</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* RSVP Modal */}
      <AnimatePresence>
        {rsvpEvent && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1115]/45 p-4 backdrop-blur-xs"
            onClick={() => setRsvpEvent(null)}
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
                onClick={() => setRsvpEvent(null)}
                aria-label="Close reservation dialog"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#6B4E56] hover:bg-[#FFF0F3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold text-[#9F1239]">
                {rsvpEvent.type} · {rsvpEvent.date}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1F1115]">
                {rsvpEvent.title}
              </h2>
              <p className="mt-2 text-xs text-[#6B4E56]">
                {rsvpEvent.location} ·{' '}
                {rsvpEvent.price === 0
                  ? 'Complimentary pass'
                  : `$${rsvpEvent.price} tuition`}
              </p>

              <form onSubmit={handleConfirmRsvp} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-medium text-[#6B4E56]"
                  >
                    Full Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3.5 py-2 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rsvp-email"
                    className="block text-xs font-medium text-[#6B4E56]"
                  >
                    Email Address
                  </label>
                  <input
                    id="rsvp-email"
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="alex@studio.com"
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
                  Confirm Reservation
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
