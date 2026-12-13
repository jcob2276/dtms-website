'use client';
import { useEffect, useRef, useState } from 'react';
import { Star, MessageSquarePlus, ChevronLeft, ChevronRight } from 'lucide-react';
import { trackReviewClick } from '@/lib/analytics';
import { fetchWebsiteReviews } from '@/lib/websiteReviews.mjs';
import { websiteCoursesConfig } from '@/lib/websiteCoursesConfig.mjs';

const AVATAR_COLORS = ['bg-slate-500', 'bg-teal-600', 'bg-amber-800', 'bg-blue-600', 'bg-emerald-600', 'bg-indigo-600', 'bg-rose-600', 'bg-cyan-600', 'bg-violet-600', 'bg-orange-600', 'bg-sky-600'];
const LOCALE_TAGS = { pl: 'pl-PL', en: 'en-GB', ua: 'uk-UA' };
// Stałe tempo przewijania niezależnie od liczby opinii (dawniej 11 kart na 80 s).
const SECONDS_PER_CARD = 80 / 11;

const initialsOf = name => name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join('') || '?';
const colorFor = name => AVATAR_COLORS[[...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % AVATAR_COLORS.length];

function formatReviewDate(iso, lang) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(LOCALE_TAGS[lang] || 'pl-PL', { month: 'long', year: 'numeric' }).format(date);
}

export default function Reviews({ dict, lang }) {
  const containerRef = useRef(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    fetchWebsiteReviews(websiteCoursesConfig, { signal: controller.signal })
      .then(rows => setReviews(rows))
      // Brak danych = sekcja pokazuje tylko przycisk do Google; nie wyświetlamy nieaktualnych opinii.
      .catch(() => setReviews([]))
      .finally(() => clearTimeout(timeout));
    return () => { clearTimeout(timeout); controller.abort(); };
  }, []);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -324, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 324, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="container px-6">
        {/* Centered Button Above Reviews */}
        <div className="flex flex-col items-center mb-12 gap-8">
          <a
            href="https://g.page/r/CaKUQEJ9fW54EB0/review"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackReviewClick()}
            aria-label="Wystaw opinię w Google Maps"
            className="inline-flex items-center gap-4 px-10 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold text-sm hover:shadow-xl hover:text-blue-600 hover:border-blue-400 transition-all group scale-110"
                     >
            <MessageSquarePlus size={20} className="group-hover:rotate-12 transition-transform text-blue-500" />
            {dict.reviews.title}
          </a>

          {reviews.length > 0 && (
            <div className="flex items-center gap-4">
              <button
                onClick={scrollLeft}
                className="p-3 rounded-full border border-slate-100 hover:bg-slate-50 transition-colors shadow-sm"
                aria-label="Poprzednia opinia"
              >
                <ChevronLeft size={24} className="text-slate-400" />
              </button>
              <button
                onClick={scrollRight}
                className="p-3 rounded-full border border-slate-100 hover:bg-slate-50 transition-colors shadow-sm"
                aria-label="Następna opinia"
              >
                <ChevronRight size={24} className="text-slate-400" />
              </button>
            </div>
          )}
        </div>

        {/* CSS Marquee Container */}
        {reviews.length > 0 && (
          <div className="relative overflow-hidden group">
            <div
              ref={containerRef}
              className="flex py-4 marquee-container"
            >
              <div
                className="marquee-content flex gap-6 animate-marquee group-hover:pause"
                style={{ animationDuration: `${Math.round(reviews.length * SECONDS_PER_CARD)}s` }}
              >
                {/* First set */}
                {reviews.map(review => (
                  <ReviewCard key={`r1-${review.id}`} review={review} lang={lang} />
                ))}
                {/* Second set for seamless loop */}
                {reviews.map(review => (
                  <ReviewCard key={`r2-${review.id}`} review={review} lang={lang} />
                ))}
              </div>
            </div>

            {/* Gradient Overlays */}
            <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
            <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
          </div>
        )}
      </div>

      <style jsx>{`
        .marquee-container {
          overflow: hidden;
          width: 100%;
        }
        .marquee-content {
          width: max-content;
          display: flex;
        }
        .animate-marquee {
          animation: marquee 80s linear infinite;
        }
        .pause {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}

function Avatar({ review }) {
  if (review.profile_photo_url) {
    return (
      <img
        src={review.profile_photo_url}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="w-12 h-12 rounded-full object-cover shadow-inner"
      />
    );
  }
  return (
    <div className={`w-12 h-12 ${colorFor(review.author_name)} rounded-full flex items-center justify-center text-white font-bold text-base shadow-inner`}>
      {initialsOf(review.author_name)}
    </div>
  );
}

function ReviewCard({ review, lang }) {
  const date = formatReviewDate(review.reviewed_at, lang);
  return (
    <div
      className="w-[300px] flex-shrink-0 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center relative hover:shadow-md transition-shadow"
    >
      <div className="relative mb-3">
        <Avatar review={review} />
        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-white rounded-full shadow flex items-center justify-center border border-slate-50">
          <svg viewBox="0 0 24 24" className="w-3 h-3">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c3.11 0 5.72-1.03 7.63-2.81l-3.57-2.77c-.98.66-2.23 1.06-4.060 1.06-3.12 0-5.76-2.11-6.71-4.94H1.71v2.86C3.6 19.84 7.53 23 12 23z" fill="#34A853"/>
            <path d="M5.29 13.54c-.24-.72-.38-1.48-.38-2.54s.14-1.82.38-2.54V5.6H1.71C.62 7.82 0 10.34 0 13s.62 5.18 1.71 7.4l3.58-2.86z" fill="#FBBC05"/>
            <path d="M12 4.75c1.69 0 3.21.58 4.41 1.73l3.31-3.31C17.71 1.25 15.11 0 12 0 7.53 0 3.6 3.16 1.71 7.4L5.29 10.2c.95-2.83 3.59-4.94 6.71-4.94z" fill="#EA4335"/>
          </svg>
        </div>
      </div>

      <h3 className="font-bold text-slate-800 text-sm mb-0.5">
        {review.author_name}
      </h3>
      {date && <p className="text-[10px] text-slate-500 mb-3">{date}</p>}

      <div className="flex gap-0.5 mb-3 text-yellow-400" aria-label={`${review.rating}/5`}>
        {[...Array(review.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
        <div className="ml-1 w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-white">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
      </div>

      <p className="text-slate-600 text-[11px] font-medium leading-relaxed italic line-clamp-4">
        &ldquo;{review.comment}&rdquo;
      </p>
    </div>
  );
}
