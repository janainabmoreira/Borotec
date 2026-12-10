import { useState } from 'react';
import { captureAttribution, readStoredGclid } from '@/lib/attribution';

// O gclid é capturado na chegada (src/lib/attribution.ts); aqui só lemos.
export function useGclidCapture(): string {
  const [gclid] = useState<string>(() => {
    captureAttribution();
    return readStoredGclid();
  });
  return gclid;
}
