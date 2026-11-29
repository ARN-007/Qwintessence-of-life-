import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {BlogsPage} from './components/BlogsPage';
import {BookingPage} from './components/BookingPage';
import {CartDrawer} from './components/CartDrawer';
import {CoachDirectoryPage} from './components/CoachDirectoryPage';
import {CoachProfileModal} from './components/CoachProfileModal';
import {CommunitiesPage} from './components/CommunitiesPage';
import {CoursesPage} from './components/CoursesPage';
import {EventsPage} from './components/EventsPage';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {ProductsPage} from './components/ProductsPage';
import type {
  BookingRecord,
  CartItem,
  Coach,
  PageRoute,
  SessionType,
} from './types';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('coaches');
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);
  const [bookingCoachId, setBookingCoachId] = useState<string | undefined>(
    undefined,
  );
  const [bookingSessionType, setBookingSessionType] =
    useState<SessionType>('discovery');

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadStored<CartItem[]>('atelier_rose_cart', []),
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadStored<BookingRecord[]>('atelier_rose_bookings', []),
  );
  const [reservedEventIds, setReservedEventIds] = useState<string[]>(() =>
    loadStored<string[]>('atelier_rose_events', []),
  );
  const [joinedCircleIds, setJoinedCircleIds] = useState<string[]>(() =>
    loadStored<string[]>('atelier_rose_circles', []),
  );

  useEffect(() => {
    try {
      localStorage.setItem('atelier_rose_cart', JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_rose_bookings', JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'atelier_rose_events',
        JSON.stringify(reservedEventIds),
      );
    } catch {
      // ignore storage errors
    }
  }, [reservedEventIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'atelier_rose_circles',
        JSON.stringify(joinedCircleIds),
      );
    } catch {
      // ignore storage errors
    }
  }, [joinedCircleIds]);

  const handleBookWithCoach = (coachId: string, sessionType: SessionType) => {
    setSelectedCoach(null);
    setBookingCoachId(coachId);
    setBookingSessionType(sessionType);
    setCurrentPage('booking');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleAddToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? {...i, quantity: i.quantity + 1} : i,
        );
      }
      return [...prev, {...item, quantity: 1}];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? {...item, quantity: item.quantity + delta} : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCreateBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleReserveEvent = (eventId: string) => {
    setReservedEventIds((prev) =>
      prev.includes(eventId) ? prev : [...prev, eventId],
    );
  };

  const handleJoinCircle = (circleId: string) => {
    setJoinedCircleIds((prev) =>
      prev.includes(circleId) ? prev : [...prev, circleId],
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FFF9FA] text-[#1F1115]">
        <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            >
              {currentPage === 'coaches' && (
                <CoachDirectoryPage
                  onSelectCoach={setSelectedCoach}
                  onBookWithCoach={handleBookWithCoach}
                  onNavigate={setCurrentPage}
                />
              )}

              {currentPage === 'blogs' && (
                <BlogsPage
                  onSelectCoach={setSelectedCoach}
                  onNavigate={setCurrentPage}
                />
              )}

              {currentPage === 'products' && (
                <ProductsPage
                  cartCount={cartCount}
                  onAddToCart={handleAddToCart}
                  onOpenCart={() => setCartOpen(true)}
                  onNavigate={setCurrentPage}
                />
              )}

              {currentPage === 'courses' && (
                <CoursesPage
                  cartCount={cartCount}
                  onAddToCart={handleAddToCart}
                  onOpenCart={() => setCartOpen(true)}
                  onNavigate={setCurrentPage}
                />
              )}

              {currentPage === 'events' && (
                <EventsPage
                  reservedEventIds={reservedEventIds}
                  onReserveEvent={handleReserveEvent}
                />
              )}

              {currentPage === 'communities' && (
                <CommunitiesPage
                  joinedCircleIds={joinedCircleIds}
                  onJoinCircle={handleJoinCircle}
                />
              )}

              {currentPage === 'booking' && (
                <BookingPage
                  initialCoachId={bookingCoachId}
                  initialSessionType={bookingSessionType}
                  bookings={bookings}
                  onCreateBooking={handleCreateBooking}
                  onCancelBooking={handleCancelBooking}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={setCurrentPage} />

        <CoachProfileModal
          coach={selectedCoach}
          onClose={() => setSelectedCoach(null)}
          onBookWithCoach={handleBookWithCoach}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}
