import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GALLERY_POSTS, type GalleryPost } from '../data/bakeryData';
import { HeritagePhotoFrame } from './HeritagePrimitives';

export function BakehouseWallSection() {
  const prefersReduced = useReducedMotion();
  const [selectedPost, setSelectedPost] = useState<GalleryPost | null>(null);

  const topRow = GALLERY_POSTS.slice(0, 4);
  const bottomRow = GALLERY_POSTS.slice(4, 8);
  const repeatedTop = [...topRow, ...topRow, ...topRow];
  const repeatedBottom = [...bottomRow, ...bottomRow, ...bottomRow];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {/* Inspired by Delta's "D de Delta" opposing image tracks framing centered editorial copy */}
      <section className="py-20 sm:py-24 bg-[#2B1E16] text-[#F3EAD8] border-b border-[#B8893B]/35 overflow-hidden marquee-wrapper">
        {/* Top Kinetic Track (Leftward) */}
        <div className="motion-safe:block motion-reduce:hidden overflow-hidden">
          <div className="animate-marquee-slow flex items-center gap-5 px-4">
            {repeatedTop.map((post, idx) => (
              <button
                key={`top-${post.id}-${idx}`}
                type="button"
                onClick={() => setSelectedPost(post)}
                data-cursor-label="Inspect"
                aria-label={`Inspect ${post.location}`}
                className="group relative shrink-0 w-48 sm:w-56 aspect-[3/4] bg-[#221611] p-1.5 border border-[#B8893B]/35 hover:border-[#D9AE62] transition-colors overflow-hidden text-left"
              >
                <HeritagePhotoFrame
                  src={post.image}
                  alt={post.alt}
                  placeholderLabel={post.placeholderLabel}
                  itemTitle={post.location}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-1.5 bottom-1.5 p-2.5 bg-gradient-to-t from-[#1A100C]/90 via-[#1A100C]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#D9AE62]">
                    {post.location}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Centered Editorial Centerpiece */}
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D9AE62] font-semibold">
            Bakehouse Journal · @oldmadrasbakingcompany
          </p>
          <h2 className="mt-3 font-serif font-bold text-[#F3EAD8] leading-[1.04] text-[clamp(2.2rem,4.3vw,3.75rem)] [text-wrap:balance]">
            Warm wood, Edison glow <em className="italic font-normal text-[#D9AE62]">&amp;</em> daily trays
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E8DCC4]/85 max-w-xl mx-auto leading-relaxed">
            Real scenes from our Chennai storefronts, pastry cases, and bread racks. Click any
            photograph above or below to inspect.
          </p>
        </div>

        {/* Bottom Kinetic Track (Rightward) */}
        <div className="motion-safe:block motion-reduce:hidden overflow-hidden">
          <div className="animate-marquee-reverse flex items-center gap-5 px-4">
            {repeatedBottom.map((post, idx) => (
              <button
                key={`bot-${post.id}-${idx}`}
                type="button"
                onClick={() => setSelectedPost(post)}
                data-cursor-label="Inspect"
                aria-label={`Inspect ${post.location}`}
                className="group relative shrink-0 w-48 sm:w-56 aspect-[3/4] bg-[#221611] p-1.5 border border-[#B8893B]/35 hover:border-[#D9AE62] transition-colors overflow-hidden text-left"
              >
                <HeritagePhotoFrame
                  src={post.image}
                  alt={post.alt}
                  placeholderLabel={post.placeholderLabel}
                  itemTitle={post.location}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-1.5 bottom-1.5 p-2.5 bg-gradient-to-t from-[#1A100C]/90 via-[#1A100C]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#D9AE62]">
                    {post.location}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Accessible Static Grid for Reduced Motion */}
        <div className="hidden motion-reduce:grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto px-5 sm:px-8">
          {GALLERY_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setSelectedPost(post)}
              className="aspect-square bg-[#221611] p-1.5 border border-[#B8893B]/35 text-left"
            >
              <HeritagePhotoFrame
                src={post.image}
                alt={post.alt}
                placeholderLabel={post.placeholderLabel}
                itemTitle={post.location}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#1A100C]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedPost(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPost.location}
          >
            <motion.div
              initial={prefersReduced ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReduced ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#F3EAD8] text-[#2B1E16] border border-[#B8893B] p-4 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center bg-[#FAF5E8] border border-[#B8893B]/60 text-[#2B1E16] hover:bg-[#6B1E1E] hover:text-[#F3EAD8] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[4/3] overflow-hidden bg-[#221611] border border-[#B8893B]/40">
                <HeritagePhotoFrame
                  src={selectedPost.image}
                  alt={selectedPost.alt}
                  placeholderLabel={selectedPost.placeholderLabel}
                  itemTitle={selectedPost.location}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-contain bg-[#221611]"
                />
              </div>

              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B1E1E] font-semibold">
                  {selectedPost.location}
                </p>
                <p className="mt-1 font-serif text-lg text-[#2B1E16]">{selectedPost.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
