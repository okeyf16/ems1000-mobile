/**
 * TanStack Query hooks — the one place screens get data from.
 * P0 skeleton: return sample data. P2: swap the queryFn bodies for apiFetch(...) calls; screens don't change.
 * Polling intervals follow docs/learning/L1 ("How fresh is the data?").
 */
import { useQuery } from '@tanstack/react-query';

import { sampleDevices, sampleState } from '@/mocks/devices';
import type { DeviceStateResponse, MyDevicesResponse } from './types';

export const POLL_LIST_MS = 30_000;
export const POLL_DETAIL_MS = 15_000;

export function useMyDevices() {
  return useQuery({
    queryKey: ['me', 'devices'],
    queryFn: async (): Promise<MyDevicesResponse> => ({ count: sampleDevices.length, devices: sampleDevices }),
    refetchInterval: POLL_LIST_MS,
  });
}

export function useDeviceState(deviceId: string) {
  return useQuery({
    queryKey: ['device', deviceId, 'state'],
    queryFn: async (): Promise<DeviceStateResponse> => {
      const state = sampleState(deviceId);
      if (!state) throw new Error(`Unknown device ${deviceId}`);
      return state;
    },
    refetchInterval: POLL_DETAIL_MS,
  });
}
