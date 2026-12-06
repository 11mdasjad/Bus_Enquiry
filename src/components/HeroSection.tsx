"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { getImageProps } from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { BannerItem, defaultBanners } from "@/lib/banner-types";

export function BannerArtwork({ banner, fullWidth = false }: { banner: BannerItem; fullWidth?: boolean }) {
  const common = { alt: banner.heading, fill: true, sizes: "100vw", loading: "eager" as const };
  const { props } = getImageProps({ ...common, src: banner.imageUrl || "/maa-laxmi-travels-banner.png" });
  const { props: mobile } = getImageProps({ ...common, src: banner.mobileImageUrl || banner.imageUrl || "/maa-laxmi-travels-banner.png" });

  return (
    <>
      {banner.imageFit === "contain" && !fullWidth && (
        <picture>
          <source media="(max-width: 767px)" sizes="100vw" srcSet={mobile.srcSet || mobile.src} />
          <img {...props} alt="" className="object-cover blur-2xl scale-110 opacity-40" />
        </picture>
      )}
      <picture>
        <source media="(max-width: 767px)" sizes="100vw" srcSet={mobile.srcSet || mobile.src} />
        {/* getImageProps supplies the optimized responsive image attributes. */}
        <img
          {...props}
          alt={banner.heading}
          style={fullWidth ? { ...props.style, position: "relative", inset: "auto", width: "100%", height: "auto" } : props.style}
          className={`banner-artwork ${banner.imageFit === "contain" ? "banner-artwork-contain" : ""} ${fullWidth ? "banner-artwork-fullwidth" : ""}`}
        />
      </picture>
    </>
  );
}

export const HeroSection: React.FC = () => {
  const [banners, setBanners] = useState<BannerItem[]>(defaultBanners);
  const [showBanner, setShowBanner] = useState(true);
  const [autoPlayInterval, setAutoPlayInterval] = useState(3000);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/banner", { cache: "no-store", signal: controller.signal });
        const data = await response.json();
        if (data.success) {
          if (typeof data.showBanner === "boolean") setShowBanner(data.showBanner);
          if (typeof data.autoPlayInterval === "number" && data.autoPlayInterval > 0) setAutoPlayInterval(data.autoPlayInterval);
          if (Array.isArray(data.banners)) setBanners(data.banners);
        }
      } catch (error) {
        if (!controller.signal.aborted) console.error("Failed to load banners:", error);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const activeBanners = banners.filter((banner) => banner.active);
  const totalSlides = activeBanners.length;
  const slideIndex = currentIndex % Math.max(totalSlides, 1);
  const currentBanner = activeBanners[slideIndex] || defaultBanners[0];
  const isPoster = currentBanner.imageFit === "contain";
  const nextSlide = useCallback(() => setCurrentIndex((index) => (index + 1) % Math.max(totalSlides, 1)), [totalSlides]);
  const prevSlide = useCallback(() => setCurrentIndex((index) => (index - 1 + totalSlides) % Math.max(totalSlides, 1)), [totalSlides]);
  const playing = !isLoading && showBanner && !isZoomOpen && !isPaused && !isInteracting && !reducedMotion && totalSlides > 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(nextSlide, autoPlayInterval);
    return () => clearTimeout(timer);
  }, [playing, currentIndex, autoPlayInterval, nextSlide]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isZoomOpen || !dialog) return;
    const expandButton = expandRef.current;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      expandButton?.focus({ preventScroll: true });
    };
  }, [isZoomOpen]);

  if (!isLoading && (!showBanner || totalSlides === 0)) return null;

  const handleButtonClick = (link: string) => {
    setIsZoomOpen(false);
    if (link.startsWith("#")) {
      document.getElementById(link.slice(1))?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
      if (link === "#booking-form") {
        setTimeout(() => document.getElementById("fullName")?.focus({ preventScroll: true }), 450);
      }
    } else {
      window.location.href = link;
    }
  };

  const navigateWithKeys = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); prevSlide(); }
    if (event.key === "ArrowRight") { event.preventDefault(); nextSlide(); }
  };

  return (
    <>
      <section
        className={`banner-hero bg-slate-950 text-white ${isPoster ? "banner-hero-poster" : ""}`}
        aria-label="Maa Laxmi Travels banners"
        aria-roledescription="carousel"
        onKeyDown={navigateWithKeys}
        onFocusCapture={(event) => {
          if (!(event.target as HTMLElement).closest("[data-carousel-playback]")) setIsInteracting(true);
        }}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsInteracting(false); }}
      >
        <div className="banner-announcement bg-gradient-to-r from-red-700 via-red-600 to-orange-600">
          <div className="animate-marquee gap-10 px-4 text-[11px] sm:text-xs font-bold tracking-wide">
            {[0, 1].map((copy) => (
              <span key={copy} aria-hidden={copy === 1 ? true : undefined}>
                🙏 !! जय माता दी !! &nbsp; • &nbsp; MAA LAXMI TRAVELS GOPALGANJ &nbsp; • &nbsp; DAILY AC SEATER & SLEEPER BUS SERVICES &nbsp; • &nbsp; BOOKING: 7488202225
              </span>
            ))}
          </div>
        </div>

        <div
          className="banner-stage relative overflow-hidden bg-slate-950"
          onTouchStart={(event) => { const touch = event.touches[0]; touchStart.current = { x: touch.clientX, y: touch.clientY }; }}
          onTouchEnd={(event) => {
            if (!touchStart.current) return;
            const dx = event.changedTouches[0].clientX - touchStart.current.x;
            const dy = event.changedTouches[0].clientY - touchStart.current.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) nextSlide(); else prevSlide(); }
            touchStart.current = null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={currentBanner.id}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.45 }}
              className={isPoster ? "relative w-full" : "absolute inset-0"}
              role="group" aria-roledescription="slide" aria-label={`${slideIndex + 1} of ${totalSlides}: ${currentBanner.heading}`}
            >
              <BannerArtwork banner={currentBanner} fullWidth={isPoster} />
            </motion.div>
          </AnimatePresence>

          {!isPoster && <div className="absolute top-3 left-3 sm:top-5 sm:left-6 flex items-center gap-2">
            <span className="rounded-full bg-slate-950/80 px-4 py-2 text-xs font-bold backdrop-blur-md">{slideIndex + 1} / {totalSlides || 1}</span>
            {totalSlides > 1 && !reducedMotion && (
              <button type="button" data-carousel-playback className="banner-icon-button" onClick={() => { setIsPaused(!(isPaused || isInteracting)); setIsInteracting(false); }} aria-label={isPaused || isInteracting ? "Play slideshow" : "Pause slideshow"}>
                {isPaused || isInteracting ? <Play size={18} /> : <Pause size={18} />}
              </button>
            )}
          </div>}
          {!isPoster && <button ref={expandRef} type="button" onClick={() => setIsZoomOpen(true)} className="banner-icon-button absolute right-3 top-3 sm:right-6 sm:top-5" aria-label="View full banner">
            <Maximize2 size={20} />
          </button>}
          {!isPoster && totalSlides > 1 && (
            <>
              <button type="button" onClick={prevSlide} aria-label="Previous slide" className="banner-icon-button absolute left-3 sm:left-6 top-1/2 -translate-y-1/2"><ChevronLeft /></button>
              <button type="button" onClick={nextSlide} aria-label="Next slide" className="banner-icon-button absolute right-3 sm:right-6 top-1/2 -translate-y-1/2"><ChevronRight /></button>
            </>
          )}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-white/10" aria-hidden="true">
            {playing && <motion.div key={`${currentIndex}-${playing}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: autoPlayInterval / 1000, ease: "linear" }} className="h-full origin-left bg-gradient-to-r from-red-500 to-amber-400" />}
          </div>
        </div>

        <h1 className="sr-only">{currentBanner.heading}</h1>
        {!isPoster && <div className="banner-caption">
          {!isPoster && totalSlides > 1 && (
            <div className="flex items-center justify-center gap-1 mt-2" aria-label="Choose a banner">
              {activeBanners.map((banner, index) => (
                <button key={banner.id} type="button" onClick={() => setCurrentIndex(index)} aria-label={`Go to slide ${index + 1}`} aria-current={slideIndex === index ? "true" : undefined} className="flex h-8 min-w-8 items-center justify-center cursor-pointer">
                  <span className={`h-1.5 rounded-full transition-all ${slideIndex === index ? "w-8 bg-amber-400" : "w-2 bg-slate-500"}`} />
                </button>
              ))}
            </div>
          )}
        </div>}
      </section>

      <dialog ref={dialogRef} className="banner-dialog" aria-label="Full banner viewer" onClose={() => setIsZoomOpen(false)} onKeyDown={navigateWithKeys}>
        {isZoomOpen && (
          <div className="flex h-full flex-col text-white">
            <div className="flex items-center justify-between gap-3 p-3 sm:px-6 bg-slate-950">
              <p className="text-sm font-bold">{currentBanner.heading} <span className="text-amber-400">({slideIndex + 1}/{totalSlides})</span></p>
              <button type="button" autoFocus onClick={() => setIsZoomOpen(false)} className="banner-icon-button shrink-0" aria-label="Close full banner"><X /></button>
            </div>
            <div className="banner-dialog-artwork relative flex-1 min-h-0 overflow-y-auto">
              <BannerArtwork banner={{ ...currentBanner, imageFit: "contain" }} fullWidth />
            </div>
            <div className="flex justify-center items-center gap-3 p-3">
              {totalSlides > 1 && <button type="button" onClick={prevSlide} aria-label="Previous full banner" className="banner-icon-button"><ChevronLeft /></button>}
              <button type="button" onClick={() => handleButtonClick(currentBanner.buttonLink)} className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold cursor-pointer">{currentBanner.buttonText || "Book Ticket"} →</button>
              {totalSlides > 1 && <button type="button" onClick={nextSlide} aria-label="Next full banner" className="banner-icon-button"><ChevronRight /></button>}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};
