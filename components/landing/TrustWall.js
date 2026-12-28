'use client';
import { useEffect, useState } from 'react';
import { websiteCoursesConfig } from '@/lib/websiteCoursesConfig.mjs';
import { PICKED_REVIEWS } from '@/components/landing/content';

// Nieruchoma ściana wybranych opinii: bez przewijania i bez próśb o wystawienie własnej.
export default function TrustWall() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const { url, apiKey } = websiteCoursesConfig;
    const ids = PICKED_REVIEWS.map((item) => item.id).join(',');
    fetch(`${url}/rest/v1/website_reviews?select=id,author_name,comment&is_visible=eq.true&id=in.(${ids})`,
      { signal: controller.signal, headers: { apikey: apiKey } })
      .then((response) => (response.ok ? response.json() : []))
      .then((rows) => setReviews(PICKED_REVIEWS.flatMap(({ id, end }) => {
        const row = rows.find((item) => item.id === id);
        if (!row) return [];
        const cut = row.comment.indexOf(end);
        return [{ id, name: row.author_name.split(' ')[0], text: cut >= 0 ? row.comment.slice(0, cut + end.length) : row.comment }];
      })))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section className="bg-slate-100 py-10 md:py-14">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="text-center text-2xl font-black md:text-3xl"><span className="text-blue-600">230+</span> opinii w Google <span className="text-yellow-500">★★★★★</span></h2>
        <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
          {reviews.map((review) => (
            <figure key={review.id} className="rounded-xl bg-white p-3 shadow-sm">
              <p className="text-xs text-yellow-500" aria-label="5 na 5">★★★★★</p>
              <blockquote className="mt-1 line-clamp-3 text-sm leading-snug text-slate-700">{review.text}</blockquote>
              <figcaption className="mt-1 text-sm font-black">{review.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
