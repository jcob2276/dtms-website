'use client';
import { useSyncExternalStore } from 'react';

// Nagłówek powtarza hasło z klikniętej reklamy (?utm_content=...), żeby strona była jej ciągiem dalszym.
const ADS = { widlak: 'na widlaka', podest: 'na podest', hds: 'na HDS', suwnica: 'na suwnicę' };

const subscribe = () => () => {};
const readTarget = () => ADS[new URLSearchParams(window.location.search).get('utm_content')] || 'na maszynę';

export default function Headline() {
  const target = useSyncExternalStore(subscribe, readTarget, () => 'na maszynę');

  return (
    <h1 className="whitespace-nowrap text-[4.2rem] font-black leading-[0.9] md:text-8xl">
      <span className="text-blue-400">Papiery</span><br />{target}
    </h1>
  );
}
