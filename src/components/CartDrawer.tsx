import {AnimatePresence, motion} from 'motion/react';
import {CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {useState} from 'react';
import type {CartItem} from '../types';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [orderReference, setOrderReference] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for instant delivery.');
      return;
    }
    setError('');
    const ref = `AR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderReference(ref);
    onClearCart();
  };

  const resetAndClose = () => {
    setOrderReference(null);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          className="fixed inset-0 z-50 flex justify-end bg-[#1F1115]/40 backdrop-blur-xs"
          onClick={resetAndClose}
        >
          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            aria-label="Academy Bag"
            className="flex h-full w-full max-w-md flex-col border-l border-[#F3D8DF] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F3D8DF] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#BE123C]" />
                <h2 className="font-serif text-lg font-medium text-[#1F1115]">
                  Your Academy Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B4E56] hover:bg-[#FFF0F3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderReference ? (
                <div className="rounded-xl border border-[#F5D0D8] bg-[#FFF5F7] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#BE123C]" />
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#1F1115]">
                    Order Confirmed
                  </h3>
                  <p className="mt-2 text-sm text-[#4A333A]">
                    Thank you, {name}. Your access links and downloads have been
                    dispatched to <span className="font-medium">{email}</span>.
                  </p>
                  <p className="mt-3 font-mono text-xs text-[#9F1239]">
                    Reference: {orderReference}
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-6 w-full rounded-lg bg-[#BE123C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#9F1239] cursor-pointer"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-lg text-[#1F1115]">
                    Your bag is currently empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6B4E56]">
                    Add digital workbooks, audio reset sessions, or online
                    courses to begin.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 border-b border-[#F7E5EA] pb-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#9F1239]">{item.subtitle}</p>
                        <h3 className="mt-0.5 text-sm font-semibold text-[#1F1115]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm tabular-nums text-[#6B4E56]">
                          ${item.price * item.quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-lg border border-[#F3D8DF]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center text-[#6B4E56] hover:bg-[#FFF5F7] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center text-[#6B4E56] hover:bg-[#FFF5F7] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#8E6D76] hover:bg-[#FFF0F3] hover:text-[#BE123C] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && !orderReference && (
              <form
                onSubmit={handleCheckout}
                className="border-t border-[#F3D8DF] bg-[#FFF9FA] px-6 py-5"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B4E56]">Total</span>
                  <span className="font-serif text-xl font-medium tabular-nums text-[#1F1115]">
                    ${subtotal}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-[#EBC6D0] bg-white px-3.5 py-2 text-sm text-[#1F1115] placeholder:text-[#9A7A83] focus:border-[#BE123C] focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email for instant access"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#EBC6D0] bg-white px-3.5 py-2 text-sm text-[#1F1115] placeholder:text-[#9A7A83] focus:border-[#BE123C] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="mt-2 text-xs font-medium text-[#BE123C]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-4 w-full rounded-lg bg-[#BE123C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9F1239] cursor-pointer"
                >
                  Complete Order · ${subtotal}
                </button>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
