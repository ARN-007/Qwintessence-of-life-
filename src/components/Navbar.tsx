import {ChevronDown, Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import type {PageRoute} from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Navbar({currentPage, onNavigate}: NavbarProps) {
  const [academyOpen, setAcademyOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setAcademyOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (page: PageRoute) => {
    setAcademyOpen(false);
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const isAcademyActive =
    currentPage === 'courses' || currentPage === 'products';

  return (
    <header className="sticky top-0 z-40 border-b border-[#F3D8DF] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 lg:gap-8 px-6">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => handleLinkClick('coaches')}
          className="font-serif text-lg lg:text-xl font-medium tracking-tight text-[#1F1115] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE123C]"
        >
          Qwintessence Of Life
        </button>

        {/* Zone 2: 5 Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#6B4E56]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('coaches')}
            className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE123C] ${
              currentPage === 'coaches'
                ? 'text-[#9F1239]'
                : 'hover:text-[#1F1115]'
            }`}
          >
            Coaches
            {currentPage === 'coaches' && (
              <motion.span
                layoutId="nav-underline"
                className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#BE123C]"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              />
            )}
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setAcademyOpen((prev) => !prev)}
              aria-expanded={academyOpen}
              className={`relative flex items-center gap-1 py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE123C] ${
                isAcademyActive ? 'text-[#9F1239]' : 'hover:text-[#1F1115]'
              }`}
            >
              <span>Academy</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  academyOpen ? 'rotate-180' : ''
                }`}
              />
              {isAcademyActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#BE123C]"
                  transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                />
              )}
            </button>

            <AnimatePresence>
              {academyOpen && (
                <motion.div
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: 4}}
                  transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-[#F3D8DF] bg-white p-2 shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => handleLinkClick('courses')}
                    className={`flex w-full flex-col items-start rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      currentPage === 'courses'
                        ? 'bg-[#FFF0F3] text-[#9F1239]'
                        : 'text-[#1F1115] hover:bg-[#FFF7F9]'
                    }`}
                  >
                    <span className="text-sm font-medium whitespace-nowrap">
                      Online Courses
                    </span>
                    <span className="text-xs text-[#6B4E56]">
                      Guided cohorts &amp; self-paced
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('products')}
                    className={`mt-1 flex w-full flex-col items-start rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      currentPage === 'products'
                        ? 'bg-[#FFF0F3] text-[#9F1239]'
                        : 'text-[#1F1115] hover:bg-[#FFF7F9]'
                    }`}
                  >
                    <span className="text-sm font-medium whitespace-nowrap">
                      Digital Products
                    </span>
                    <span className="text-xs text-[#6B4E56]">
                      Workbooks, decks &amp; audio
                    </span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('blogs')}
            className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE123C] ${
              currentPage === 'blogs' ? 'text-[#9F1239]' : 'hover:text-[#1F1115]'
            }`}
          >
            Blogs
            {currentPage === 'blogs' && (
              <motion.span
                layoutId="nav-underline"
                className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#BE123C]"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('events')}
            className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE123C] ${
              currentPage === 'events' ? 'text-[#9F1239]' : 'hover:text-[#1F1115]'
            }`}
          >
            Events
            {currentPage === 'events' && (
              <motion.span
                layoutId="nav-underline"
                className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#BE123C]"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('communities')}
            className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE123C] ${
              currentPage === 'communities'
                ? 'text-[#9F1239]'
                : 'hover:text-[#1F1115]'
            }`}
          >
            Communities
            {currentPage === 'communities' && (
              <motion.span
                layoutId="nav-underline"
                className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#BE123C]"
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              />
            )}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('booking')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#BE123C] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#9F1239] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE123C]"
          >
            Book Session
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1F1115] hover:bg-[#FFF0F3] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -6}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="border-t border-[#F3D8DF] bg-white px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {(
                [
                  {id: 'coaches', label: 'Coaches'},
                  {id: 'courses', label: 'Online Courses'},
                  {id: 'products', label: 'Digital Products'},
                  {id: 'blogs', label: 'Blogs'},
                  {id: 'events', label: 'Upcoming Events'},
                  {id: 'communities', label: 'Communities'},
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === item.id
                      ? 'bg-[#FFF0F3] text-[#9F1239]'
                      : 'text-[#1F1115] hover:bg-[#FFF9FA]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('booking')}
                className="mt-3 flex min-h-11 items-center justify-center rounded-lg bg-[#BE123C] px-4 text-sm font-semibold text-white hover:bg-[#9F1239] cursor-pointer"
              >
                Book Discovery or Mind Reset
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
