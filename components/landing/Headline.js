'use client';
import { useSyncExternalStore } from 'react';

// Nagłówek powtarza hasło z klikniętej reklamy (?utm_content=...), żeby strona była jej ciągiem dalszym.
const ADS = { widlak: 'na widlaka.', podest: 'na podest.', hds: 'na HDS.', suwnica: 'na suwnicę.' };

const subscribe = () => () => {};
const readTarget = () => ADS[new URLSearchParams(window.location.search).get('utm_content')] || 'na maszynę.';

export default function Headline() {
  const target = useSyncExternalStore(subscribe, readTarget, () => 'na maszynę.');

  return (
    <h1 className="text-[2.9rem] font-black leading-[0.95] text-balance md:text-6xl">
      Wskakuj {target}<br />
      <span className="text-blue-400">Zdobądź umiejętności i kwalifikacje.</span>
    </h1>
  );
}
