'use client';

import { useCallback, useEffect, useState } from 'react';
import { LearningStoreData, readLocalStore } from '@/features/storage';

export function useLearningStore() {
  const [store, setStore] = useState<LearningStoreData | null>(null);

  const refresh = useCallback(() => {
    setStore(readLocalStore());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { store, refresh };
}
