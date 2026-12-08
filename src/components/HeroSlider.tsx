'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';

export interface HeroSlide {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export function HeroSlider({
  slides,
  primaryCta,
  secondaryCta,
  labels,
}: {
  slides: HeroSlide[];
  primaryCta: string;
  secondaryCta: string;
  labels: { pause: string; play: string; previous: string; next: string; slide: string };
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const touchStart = useRef<number | null>(null);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(motion.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion(); syncVisibility();
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (heroRef.current) observer.observe(heroRef.current);
    return () => { motion.removeEventListener('change', syncMotion); document.removeEventListener('visibilitychange', syncVisibility); observer.disconnect(); };
  }, []);
  useEffect(() => {
    if (slides.length <= 1 || !visible || !pageVisible || reducedMotion) return;
    const timer = window.setTimeout(() => setActiveIndex((prev) => (prev + 1) % slides.length), 5000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, slides.length, visible, pageVisible, reducedMotion]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  const current = slides[activeIndex];

  return (
    <section
      ref={heroRef}
      aria-label={slides[0].title}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => { if (touchStart.current === null) return; const delta = event.changedTouches[0].clientX - touchStart.current; touchStart.current = null; if (Math.abs(delta) > 50) { const rtl = document.documentElement.dir === 'rtl'; (delta < 0 !== rtl ? goNext : goPrev)(); } }}
      className="relative overflow-hidden border-b border-sand-border bg-canvas"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:min-h-[590px] lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-16">
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nila-800">{current.eyebrow}</p>
          {activeIndex === 0 ? (
            <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-nila-950 sm:text-5xl lg:text-6xl">{current.title}</h1>
          ) : (
            <><h1 className="sr-only">{slides[0].title}</h1><h2 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-nila-950 sm:text-5xl lg:text-6xl">{current.title}</h2></>
          )}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">{current.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-nila-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-nila-800">{primaryCta}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
            <Link href="/products" className="inline-flex items-center rounded-full border border-sand-border bg-white px-6 py-3.5 text-sm font-semibold text-nila-950 hover:border-nila-700">{secondaryCta}</Link>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3" role="group" aria-label={labels.slide}>
            <button type="button" aria-label={labels.previous} onClick={goPrev} className="rounded-full border border-sand-border bg-white p-2.5 text-nila-900"><ChevronLeft className="h-5 w-5 rtl:rotate-180" /></button>
            {slides.map((slide, idx) => <button key={slide.title} type="button" aria-pressed={idx === activeIndex} aria-label={`${labels.slide} ${idx+1}`} onClick={() => setActiveIndex(idx)} className={`h-2.5 rounded-full transition-all ${idx === activeIndex ? 'w-8 bg-nila-800' : 'w-2.5 bg-nila-100'}`} />)}
            <button type="button" aria-label={labels.next} onClick={goNext} className="rounded-full border border-sand-border bg-white p-2.5 text-nila-900"><ChevronRight className="h-5 w-5 rtl:rotate-180" /></button>
          </div>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-sand-border bg-sand shadow-[0_18px_60px_-32px_#2149a050]">
          {slides.map((slide, idx) => (
            <div key={slide.title} aria-hidden={idx !== activeIndex} className={`absolute inset-0 transition-opacity duration-700 ${idx === activeIndex ? 'opacity-100' : 'opacity-0'}`}>
              <Image src={slide.image} alt={slide.imageAlt} fill priority={idx === 0} sizes="(max-width: 1024px) 100vw, 52vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
