'use client';
import { useEffect, useState } from 'react';
import { websiteCoursesConfig } from '@/lib/websiteCoursesConfig.mjs';

// Reklama działa cały rok, więc datę bierzemy z panelu kursów, a nie z tekstu strony.
export default function NextStart() {
  const [date, setDate] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Warsaw' });
    const { url, apiKey } = websiteCoursesConfig;
    fetch(`${url}/rest/v1/website_course_entries?select=starts_on&is_visible=eq.true&starts_on=gte.${today}&order=starts_on.asc&limit=1`,
      { signal: controller.signal, cache: 'no-store', headers: { apikey: apiKey } })
      .then((response) => (response.ok ? response.json() : []))
      .then(([entry]) => {
        if (entry) setDate(entry.starts_on.split('-').reverse().join('.'));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <p className="mt-6 inline-block rounded-full bg-blue-600 px-5 py-2 font-black">
      {date ? `Najbliższy start: ${date}` : 'Nowe grupy przez cały rok'}
    </p>
  );
}
