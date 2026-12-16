/**
 * SAMPLE DATA for the P0 skeleton, shaped exactly like the API contract.
 * Removed in P2 when screens call the real API.
 */
import type { DeviceStateResponse, DeviceSummary } from '@/api/types';

export const sampleDevices: DeviceSummary[] = [
  {
    device_id: 'ems-sim-01',
    nickname: 'Sim generator',
    role: 'operator',
    run_state: 'Running',
    fuel: 72,
    faults: [],
    warnings: [],
    connection_status: 'Online',
    age_s: 34,
  },
  {
    device_id: 'ems-0001',
    nickname: 'Wokwi test unit',
    role: 'operator',
    run_state: 'Fault',
    fuel: 18,
    faults: ['low_oil'],
    warnings: [],
    connection_status: 'Online',
    age_s: 212,
  },
  {
    device_id: 'ems-demo-02',
    nickname: 'Office backup',
    role: 'viewer',
    run_state: 'Off',
    fuel: 55,
    faults: [],
    warnings: [],
    connection_status: 'Offline',
    age_s: 5400,
  },
];

export function sampleState(deviceId: string): DeviceStateResponse | undefined {
  const d = sampleDevices.find((x) => x.device_id === deviceId);
  if (!d) return undefined;
  const running = d.run_state === 'Running';
  return {
    device_id: d.device_id,
    source: 'stored',
    received_at: new Date(Date.now() - d.age_s * 1000).toISOString(),
    age_s: d.age_s,
    readings: {
      v: running ? 229.8 : 0,
      i: running ? 6.1 : 0,
      f: running ? 50.0 : 0,
      fuel: d.fuel ?? 0,
      oil: d.faults.includes('low_oil') ? 2 : 0,
      oil_state: d.faults.includes('low_oil') ? 'critical' : 'ok',
      t: running ? 78.5 : 31.0,
      vb: 12.9,
      soc_pct: null,
      soc_reliable: false,
      load_pct: running ? 44.9 : 0,
    },
    status: {
      run: ({ Off: 0, Cranking: 1, Running: 2, Stopping: 3, Fault: 4 } as const)[d.run_state],
      run_state: d.run_state,
      flt: d.faults.includes('low_oil') ? 1 : 0,
      faults: d.faults,
      warnings: d.warnings,
    },
    link: {
      rssi: -71,
      connection_status: d.connection_status,
      last_status_change: null,
      seq: 812,
      sv: 1,
    },
  };
}
