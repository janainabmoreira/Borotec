import { useState } from 'react';
import { captureAttribution, readStoredUtms, type UTMData } from '@/lib/attribution';

export type { UTMData };

const DIRECT: UTMData = { utm_source: 'direto', utm_medium: 'direto', utm_campaign: '', utm_term: '', utm_content: '' };

// A origem é capturada na chegada (src/lib/attribution.ts, chamado no
// main.tsx); aqui só lemos o que ficou guardado.
export function useUTMCapture(): UTMData {
  const [utms] = useState<UTMData>(() => {
    captureAttribution();
    return readStoredUtms() ?? DIRECT;
  });
  return utms;
}
