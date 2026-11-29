import type {PageRoute} from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="border-t border-[#F3D8DF] bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-serif text-xl font-medium text-[#1F1115]">
              Qwintessence Of Life
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6B4E56]">
              A curated global collective for life clarity, personal development,
              sustainable business architecture, and executive leadership.
            </p>
            <p className="mt-6 text-xs text-[#8E6D76]">
              New York · London · Paris · Stockholm · Singapore · Toronto
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-sans text-xs font-semibold text-[#9F1239]">
                Coaching
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#6B4E56]">
                <li>
                  <button
                    type="button"
                    onClick={() => go('coaches')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Find a Coach
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('booking')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Discovery Calls
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('booking')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Weekly Mind Reset
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold text-[#9F1239]">
                Academy &amp; Journal
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#6B4E56]">
                <li>
                  <button
                    type="button"
                    onClick={() => go('courses')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Online Courses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('products')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Digital Products
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('blogs')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Editorial Blogs
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold text-[#9F1239]">
                Gatherings
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#6B4E56]">
                <li>
                  <button
                    type="button"
                    onClick={() => go('events')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Upcoming Events
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => go('communities')}
                    className="transition-colors hover:text-[#1F1115] cursor-pointer"
                  >
                    Upcoming Communities
                  </button>
                </li>
                <li>
                  <a
                    href="mailto:concierge@qwintessenceoflife.com"
                    className="transition-colors hover:text-[#1F1115]"
                  >
                    concierge@qwintessenceoflife.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#F7E5EA] pt-8 text-xs text-[#8E6D76] sm:flex-row sm:items-center">
          <p>© 2026 Qwintessence Of Life Coaching Collective. All rights reserved.</p>
          <p>ICF &amp; EMCC Accredited Practitioners</p>
        </div>
      </div>
    </footer>
  );
}
