'use client';
import { useEffect, useState } from 'react';
import CallButton from '@/components/landing/CallButton';

// Pasek na telefonie pojawia się dopiero, gdy przycisk z góry strony zniknie z ekranu.
export default function StickyCall({ watchId }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(target);
    return () => observer.disconnect();
  }, [watchId]);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white p-3 md:hidden">
      <CallButton />
    </div>
  );
}
