import {Calendar, CheckCircle2, Clock, Trash2} from 'lucide-react';
import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {COACHES} from '../data/platformData';
import type {BookingRecord, SessionType} from '../types';
import {CoachVisual} from './EditorialVisuals';

interface BookingPageProps {
  initialCoachId?: string;
  initialSessionType?: SessionType;
  bookings: BookingRecord[];
  onCreateBooking: (booking: BookingRecord) => void;
  onCancelBooking: (id: string) => void;
}

const TIME_SLOTS = [
  '09:00',
  '10:30',
  '13:00',
  '15:30',
  '18:00',
  '19:30',
];

const TIMEZONES = [
  'EST (UTC-5)',
  'PST (UTC-8)',
  'GMT (UTC+0)',
  'CET (UTC+1)',
  'SGT (UTC+8)',
];

function buildNextTenDays() {
  const days: Array<{label: string; shortDay: string; dateNum: string; dayIndex: number}> = [];
  const base = new Date('2026-11-30T10:00:00');
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let i = 0; i < 10; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push({
      label: `${dayNames[d.getDay()]}, ${monthNames[d.getMonth()]} ${d.getDate()}`,
      shortDay: dayNames[d.getDay()],
      dateNum: `${monthNames[d.getMonth()]} ${d.getDate()}`,
      dayIndex: d.getDay(),
    });
  }
  return days;
}

export function BookingPage({
  initialCoachId,
  initialSessionType = 'discovery',
  bookings,
  onCreateBooking,
  onCancelBooking,
}: BookingPageProps) {
  const days = useMemo(() => buildNextTenDays(), []);

  const [sessionType, setSessionType] = useState<SessionType>(initialSessionType);
  const [coachId, setCoachId] = useState<string>(initialCoachId || COACHES[0].id);
  const [selectedDay, setSelectedDay] = useState<string>(days[0].label);
  const [timeSlot, setTimeSlot] = useState<string>('10:30');
  const [timezone, setTimezone] = useState<string>(TIMEZONES[0]);
  const [recurringWeekly, setRecurringWeekly] = useState<boolean>(
    initialSessionType === 'mind-reset',
  );
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [focusNotes, setFocusNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const selectedCoach = useMemo(
    () => COACHES.find((c) => c.id === coachId) ?? COACHES[0],
    [coachId],
  );

  const handleSessionTypeChange = (next: SessionType) => {
    setSessionType(next);
    setRecurringWeekly(next === 'mind-reset');
    setConfirmedId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())) {
      setError('Please provide a valid email address for your calendar invite.');
      return;
    }
    setError('');

    const record: BookingRecord = {
      id: `BK-${Math.floor(10000 + Math.random() * 90000)}`,
      sessionType,
      coachId: selectedCoach.id,
      coachName: selectedCoach.name,
      dateLabel: selectedDay,
      timeSlot,
      timezone,
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      focusNotes: focusNotes.trim(),
      recurringWeekly: sessionType === 'mind-reset' && recurringWeekly,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };

    onCreateBooking(record);
    setConfirmedId(record.id);
    setFocusNotes('');
  };

  return (
    <section className="bg-[#FFF9FA] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#9F1239]">
            Seamless Session Scheduling
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1F1115] sm:text-5xl text-balance">
            Book a Discovery Call or Weekly Mind Reset
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5C4149]">
            Start with a complimentary 20-minute Discovery Call to verify coach
            chemistry, or reserve a 45-minute Weekly Mind Reset session for
            structured mental clarity.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left: Interactive Scheduler */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[#F3D8DF] bg-white p-6 sm:p-8">
              {/* Step 1: Session Type */}
              <div>
                <h2 className="font-sans text-xs font-semibold text-[#9F1239]">
                  01. Select Session Format
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleSessionTypeChange('discovery')}
                    className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      sessionType === 'discovery'
                        ? 'border-[#BE123C] bg-[#FFF5F7]'
                        : 'border-[#F3D8DF] bg-white hover:bg-[#FFF9FA]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-medium text-[#1F1115]">
                        Discovery Call
                      </span>
                      <span className="text-xs font-semibold text-[#9F1239]">
                        Complimentary
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B4E56]">
                      20 min · Goals alignment, chemistry check &amp; roadmap
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSessionTypeChange('mind-reset')}
                    className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      sessionType === 'mind-reset'
                        ? 'border-[#BE123C] bg-[#FFF5F7]'
                        : 'border-[#F3D8DF] bg-white hover:bg-[#FFF9FA]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-medium text-[#1F1115]">
                        Weekly Mind Reset
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-[#9F1239]">
                        ${Math.round(selectedCoach.priceMin * 0.75)} / session
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B4E56]">
                      45 min · Loop closure, somatic calm &amp; 3 weekly anchors
                    </p>
                  </button>
                </div>
              </div>

              {/* Step 2: Select Coach */}
              <div className="mt-8 border-t border-[#F7E5EA] pt-7">
                <h2 className="font-sans text-xs font-semibold text-[#9F1239]">
                  02. Choose Your Coach
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {COACHES.map((coach) => {
                    const active = coach.id === selectedCoach.id;
                    return (
                      <button
                        key={coach.id}
                        type="button"
                        onClick={() => {
                          setCoachId(coach.id);
                          setConfirmedId(null);
                        }}
                        className={`flex items-center gap-3.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#BE123C] bg-[#FFF5F7]'
                            : 'border-[#F3D8DF] bg-white hover:bg-[#FFF9FA]'
                        }`}
                      >
                        <CoachVisual
                          coach={coach}
                          className="h-14 w-12 shrink-0 rounded-lg"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#1F1115]">
                            {coach.name}
                          </p>
                          <p className="truncate text-xs text-[#6B4E56]">
                            {coach.discipline} · {coach.country}
                          </p>
                          <p className="mt-0.5 text-xs tabular-nums text-[#9F1239]">
                            {coach.yearsExperience} yrs · ${coach.priceMin}–$
                            {coach.priceMax}/hr
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Date & Time */}
              <div className="mt-8 border-t border-[#F7E5EA] pt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-sans text-xs font-semibold text-[#9F1239]">
                    03. Select Date &amp; Time
                  </h2>
                  <select
                    aria-label="Select timezone"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3 py-1.5 text-xs text-[#1F1115] focus:border-[#BE123C] focus:outline-none cursor-pointer"
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz} value={tz}>
                        {tz}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {days.map((d) => {
                    const active = selectedDay === d.label;
                    return (
                      <button
                        key={d.label}
                        type="button"
                        onClick={() => setSelectedDay(d.label)}
                        className={`rounded-lg border px-3 py-2.5 text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-[#BE123C] bg-[#BE123C] text-white'
                            : 'border-[#F3D8DF] bg-[#FFF9FA] text-[#1F1115] hover:border-[#BE123C]/40'
                        }`}
                      >
                        <span className="block text-[11px] opacity-80">
                          {d.shortDay}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold tabular-nums">
                          {d.dateNum}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`rounded-lg border px-4 py-2 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'border-[#BE123C] bg-[#FFF0F3] text-[#9F1239]'
                            : 'border-[#F3D8DF] bg-white text-[#6B4E56] hover:border-[#BE123C]/40'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>

                {sessionType === 'mind-reset' && (
                  <label className="mt-5 flex items-center gap-3 rounded-xl border border-[#F5D0D8] bg-[#FFF5F7] p-3.5 text-sm text-[#1F1115] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={recurringWeekly}
                      onChange={(e) => setRecurringWeekly(e.target.checked)}
                      className="h-4 w-4 accent-[#BE123C]"
                    />
                    <span>
                      Repeat weekly at this day &amp; time (recommended for Mind
                      Reset consistency)
                    </span>
                  </label>
                )}
              </div>

              {/* Step 4: Details & Confirm */}
              <form
                onSubmit={handleSubmit}
                className="mt-8 border-t border-[#F7E5EA] pt-7"
              >
                <h2 className="font-sans text-xs font-semibold text-[#9F1239]">
                  04. Your Details
                </h2>

                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#6B4E56]"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Jordan Avery"
                      className="mt-1.5 w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3.5 py-2.5 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-medium text-[#6B4E56]"
                    >
                      Email Address
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="jordan@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3.5 py-2.5 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-[#6B4E56]"
                  >
                    What would you like clarity on? (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={focusNotes}
                    onChange={(e) => setFocusNotes(e.target.value)}
                    placeholder={
                      sessionType === 'discovery'
                        ? 'Share your current role, transition, or coaching goals...'
                        : 'Share any open loops or decisions weighing on your week...'
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#EBC6D0] bg-[#FFF9FA] px-3.5 py-2.5 text-sm text-[#1F1115] focus:border-[#BE123C] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="mt-3 text-xs font-medium text-[#BE123C]">
                    {error}
                  </p>
                )}

                {confirmedId && (
                  <motion.div
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    className="mt-5 flex items-start gap-3 rounded-xl border border-[#BE123C]/30 bg-[#FFF0F3] p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BE123C]" />
                    <div className="text-sm text-[#1F1115]">
                      <p className="font-semibold">
                        Session Confirmed ({confirmedId})
                      </p>
                      <p className="mt-0.5 text-xs text-[#5C4149]">
                        Your{' '}
                        {sessionType === 'discovery'
                          ? 'Discovery Call'
                          : 'Weekly Mind Reset'}{' '}
                        with {selectedCoach.name} is scheduled for {selectedDay}{' '}
                        at {timeSlot} ({timezone}).
                      </p>
                    </div>
                  </motion.div>
                )}

                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-[#BE123C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9F1239] cursor-pointer sm:w-auto"
                >
                  {sessionType === 'discovery'
                    ? 'Confirm Complimentary Discovery Call'
                    : 'Confirm Weekly Mind Reset'}
                </button>
              </form>
            </div>
          </div>

          {/* Right: Summary & Upcoming Bookings */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#F3D8DF] bg-white p-6">
              <p className="text-xs font-semibold text-[#9F1239]">
                Booking Summary
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#1F1115]">
                {sessionType === 'discovery'
                  ? '20-Min Discovery Call'
                  : '45-Min Weekly Mind Reset'}
              </h3>
              <p className="mt-1 text-sm text-[#6B4E56]">
                with {selectedCoach.name}
              </p>

              <dl className="mt-5 space-y-3 border-t border-[#F7E5EA] pt-4 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#6B4E56]">Coach Location</dt>
                  <dd className="font-medium text-[#1F1115]">
                    {selectedCoach.city}, {selectedCoach.country}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B4E56]">Selected Date</dt>
                  <dd className="font-medium text-[#1F1115]">{selectedDay}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B4E56]">Time</dt>
                  <dd className="font-medium tabular-nums text-[#1F1115]">
                    {timeSlot} · {timezone}
                  </dd>
                </div>
                {sessionType === 'mind-reset' && (
                  <div className="flex justify-between">
                    <dt className="text-[#6B4E56]">Cadence</dt>
                    <dd className="font-medium text-[#9F1239]">
                      {recurringWeekly ? 'Recurring Weekly' : 'Single Session'}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#F7E5EA] pt-3 text-sm">
                  <dt className="text-[#6B4E56]">Total Due</dt>
                  <dd className="font-semibold tabular-nums text-[#1F1115]">
                    {sessionType === 'discovery'
                      ? 'Free'
                      : `$${Math.round(selectedCoach.priceMin * 0.75)}`}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#F3D8DF] bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium text-[#1F1115]">
                  Your Scheduled Sessions
                </h3>
                <span className="text-xs tabular-nums text-[#9F1239]">
                  {bookings.length}
                </span>
              </div>

              {bookings.length === 0 ? (
                <p className="mt-3 text-xs leading-relaxed text-[#6B4E56]">
                  No sessions scheduled yet. Confirmed discovery calls and mind
                  reset sessions will appear here.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl border border-[#F5D0D8] bg-[#FFF9FA] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[#9F1239]">
                            {b.sessionType === 'discovery'
                              ? 'Discovery Call'
                              : b.recurringWeekly
                                ? 'Weekly Mind Reset · Recurring'
                                : 'Mind Reset Session'}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-[#1F1115]">
                            {b.coachName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onCancelBooking(b.id)}
                          aria-label={`Cancel session ${b.id}`}
                          className="rounded p-1 text-[#8E6D76] hover:bg-[#FCE7EE] hover:text-[#BE123C] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#6B4E56]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-[#BE123C]" />
                          {b.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="h-3 w-3 text-[#BE123C]" />
                          {b.timeSlot}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
