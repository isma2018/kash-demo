'use client';

import { DEMO } from '@/lib/demo/api';

export function DemoBanner() {
  if (!DEMO) return null;
  return (
    <p className="bg-ink px-4 py-2 text-center text-sm text-white">
      Version de démonstration : les scores sont des exemples et rien n’est enregistré.
    </p>
  );
}
