import { useTravel, type UseTravelResult } from 'use-travel';

export const useCounter = (): UseTravelResult<{ count: number }> =>
  useTravel({ count: 0 });
