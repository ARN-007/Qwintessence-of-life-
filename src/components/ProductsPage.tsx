import {Check, Eye, ShoppingBag, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {DIGITAL_PRODUCTS} from '../data/platformData';
import type {CartItem, DigitalProduct, PageRoute} from '../types';
import {ProductCoverVisual} from './EditorialVisuals';

interface ProductsPageProps {
  cartCount: number;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  onOpenCart: () => void;
  onNavigate: (page: PageRoute) => void;
}

const FORMATS: Array<'All' | DigitalProduct['format']> = [
  'All',
  'Workbook',
  'Templates',
  'Audio',
  'Deck',
];

export function ProductsPage({
  cartCount,
  onAddToCart,
  onOpenCart,
  onNavigate,
}: ProductsPageProps) {
  const [selectedFormat, setSelectedFormat] = useState<
    'All' | DigitalProduct['format']
  >('All');
  const [previewProduct, setPreviewProduct] = useState<DigitalProduct | null>(
    null,
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedFormat === 'All') return DIGITAL_PRODUCTS;
    return DIGITAL_PRODUCTS.filter((p) => p.format === selectedFormat);
  }, [selectedFormat]);

  const handleAdd = (product: DigitalProduct) => {
    onAddToCart({
      id: product.id,
      kind: 'product',
      title: product.title,
      subtitle: `${product.format} · ${product.category}`,
      price: product.price,
    });
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1600);
  };

  return (
    <section className="min-h-[75vh] bg-[#FFF9FA] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F3D8DF] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-[#9F1239]">
                Digital Products
              </span>
              <span aria-hidden="true" className="text-[#C8A3AE]">
                /
              </span>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="text-[#6B4E56] hover:text-[#9F1239] hover:underline cursor-pointer"
              >
                Switch to Online Courses
              </button>
            </div>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#1F1115] sm:text-5xl text-balance">
              Minimalist tools for daily clarity and self-leadership
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5C4149]">
              Instant-access workbooks, Notion executive workspaces, audio mind
              resets, and structured conversation decks crafted by our coaches.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 self-start rounded-lg border border-[#BE123C]/30 bg-white px-4 py-2.5 text-xs font-semibold text-[#9F1239] transition-colors hover:bg-[#FFF0F3] whitespace-nowrap cursor-pointer md:self-auto"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>

        {/* Format Filters */}
        <div className="mt-7 flex flex-wrap gap-2">
          {FORMATS.map((fmt) => {
            const active = selectedFormat === fmt;
            return (
              <button
                key={fmt}
                type="button"
                onClick={() => setSelectedFormat(fmt)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#BE123C] text-white'
                    : 'bg-white text-[#6B4E56] border border-[#F3D8DF] hover:bg-[#FFF0F3] hover:text-[#9F1239]'
                }`}
              >
                {fmt === 'All' ? 'All Formats' : fmt}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const added = justAddedId === product.id;
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#F3D8DF] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BE123C]/40"
              >
                <ProductCoverVisual
                  product={product}
                  className="aspect-[4/3] w-full border-b border-[#F3D8DF]"
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-[#6B4E56]">
                    <span>
                      {product.format} · {product.category}
                    </span>
                    <span className="font-semibold tabular-nums text-[#1F1115]">
                      ${product.price}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-xl font-medium text-[#1F1115]">
                    {product.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4149]">
                    {product.description}
                  </p>
                  <p className="mt-3 text-xs text-[#8E6D76]">
                    {product.pagesOrDuration}
                  </p>

                  <div className="mt-auto flex items-center gap-3 pt-5">
                    <button
                      type="button"
                      onClick={() => setPreviewProduct(product)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#EBC6D0] px-3.5 py-2 text-xs font-semibold text-[#1F1115] transition-colors hover:bg-[#FFF5F7] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer ${
                        added
                          ? 'bg-[#881337]'
                          : 'bg-[#BE123C] hover:bg-[#9F1239]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <span>Add to Bag · ${product.price}</span>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Preview Modal */}
      <AnimatePresence>
        {previewProduct && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1115]/45 p-4 backdrop-blur-xs"
            onClick={() => setPreviewProduct(null)}
          >
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 10}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#F3D8DF] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewProduct(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#F3D8DF] bg-white text-[#1F1115] hover:bg-[#FFF0F3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <ProductCoverVisual
                product={previewProduct}
                className="aspect-[16/9] w-full border-b border-[#F3D8DF]"
              />

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#9F1239]">
                  {previewProduct.format} · {previewProduct.category} ·{' '}
                  {previewProduct.pagesOrDuration}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#1F1115]">
                  {previewProduct.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A333A]">
                  {previewProduct.description}
                </p>

                <div className="mt-5 border-t border-[#F7E5EA] pt-4">
                  <p className="text-xs font-semibold text-[#9F1239]">
                    What is included
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#4A333A]">
                    {previewProduct.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#BE123C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <span className="font-serif text-2xl font-medium tabular-nums text-[#1F1115]">
                    ${previewProduct.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      handleAdd(previewProduct);
                      setPreviewProduct(null);
                      onOpenCart();
                    }}
                    className="rounded-lg bg-[#BE123C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9F1239] cursor-pointer"
                  >
                    Add &amp; Open Bag
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
