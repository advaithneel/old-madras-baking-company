import { Clock, ExternalLink, MapPin, Phone, ShoppingBag } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BAKERY_PHOTOS, OUTLETS } from '../data/bakeryData';
import { HeritagePhotoFrame, OrnamentalDivider } from './HeritagePrimitives';

export function OutletsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="outlets"
      className="py-24 sm:py-32 bg-[#1F3A2E] text-[#F3EAD8] border-b border-[#B8893B]/45 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Inspired by Delta's Deep Moss Sustainability Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#D9AE62] font-semibold">
              All Natural · Zero Preservatives · Four Chennai Doors
            </p>
            <h2 className="mt-3 font-serif font-bold text-[#F3EAD8] leading-[1.04] text-[clamp(2.25rem,4.3vw,3.9rem)] [text-wrap:balance]">
              From hearth <em className="italic font-normal text-[#D9AE62]">to</em> Chennai tables
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#E8DCC4]/90 leading-relaxed max-w-xl">
              Drop by our Alwarpet flagship or sister bakehouses in Adyar, Chetpet, and
              Nungambakkam for warm morning croissants and brass-filtered coffee—or order fresh to
              your doorstep via Swiggy and Zomato.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F3EAD8]">
              <span className="inline-flex items-center gap-2 tabular-nums">
                <Clock className="w-4 h-4 text-[#D9AE62]" aria-hidden="true" />
                Open 8:00 AM – 9:00 PM daily
              </span>
              <span className="text-[#D9AE62]" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums font-medium">Around ₹300 for two</span>
            </div>
          </div>

          {/* Dual Framed Storefront Photography */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-7 vintage-double-border-dark p-2 bg-[#172C23]">
              <div className="aspect-[4/3] overflow-hidden">
                <HeritagePhotoFrame
                  src={BAKERY_PHOTOS.exteriorTrees}
                  alt="Old Madras Baking Company storefront framed by green Chennai trees and warm interior glow"
                  imgClassName="w-full h-full object-cover"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="sm:col-span-5 vintage-double-border-dark p-2 bg-[#172C23]">
              <div className="aspect-[3/4] overflow-hidden">
                <HeritagePhotoFrame
                  src={BAKERY_PHOTOS.interiorShelves}
                  alt="Dark walls, rusks on wooden shelves, and afternoon seating inside OMBC"
                  imgClassName="w-full h-full object-cover"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>

        <OrnamentalDivider tone="dark" className="mb-14" />

        {/* 4 Chennai Outlet Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {OUTLETS.map((outlet, index) => (
            <motion.article
              key={outlet.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="bg-[#172C23] border border-[#B8893B]/45 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3 border-b border-[#B8893B]/30">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D9AE62] font-semibold">
                    Outlet 0{index + 1} · {outlet.isFlagship ? 'Flagship Listing' : 'Chennai'}
                  </span>
                  <span className="text-xs text-[#E8DCC4]/80 tabular-nums">{outlet.priceForTwo}</span>
                </div>

                <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-[#F3EAD8]">
                  {outlet.neighbourhood}
                </h3>

                <p className="mt-2.5 flex items-start gap-2 text-sm sm:text-base text-[#F3EAD8] font-medium">
                  <MapPin
                    className="w-4 h-4 text-[#D9AE62] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{outlet.address}</span>
                </p>

                <p className="mt-1.5 text-sm text-[#E8DCC4]/80 pl-6">{outlet.landmark}</p>

                <div className="mt-3 pl-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.14em] text-[#D9AE62] tabular-nums">
                  <span>Hours: {outlet.hours}</span>
                  {outlet.phone && (
                    <>
                      <span aria-hidden="true">·</span>
                      <a
                        href={`tel:${outlet.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1 text-[#F3EAD8] hover:text-[#D9AE62] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{outlet.phone}</span>
                      </a>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#B8893B]/30 flex flex-wrap items-center gap-3">
                <a
                  href={outlet.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#F3EAD8] text-[#2B1E16] hover:bg-[#D9AE62] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AE62]"
                >
                  <span>{outlet.isFlagship ? 'Google Maps Listing' : 'Get directions'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <a
                  href={outlet.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#1F3A2E] text-[#F3EAD8] border border-[#B8893B]/60 hover:border-[#D9AE62] hover:text-[#D9AE62] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AE62]"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Order on Swiggy</span>
                </a>

                <a
                  href={outlet.zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#1F3A2E] text-[#F3EAD8] border border-[#B8893B]/60 hover:border-[#D9AE62] hover:text-[#D9AE62] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AE62]"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Order on Zomato</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
