/**
 * Types for the pilot API contract (docs/api/pilot-api-contract.md, v0.3).
 * Hand-written for the pilot; generated from the API's openapi.json before MVP (plan §14).
 */

export type RunState = 'Off' | 'Cranking' | 'Running' | 'Stopping' | 'Fault';
export type ConnectionStatus = 'Online' | 'Offline';
export type OilState = 'ok' | 'low' | 'critical';

/** One item from GET /api/me/devices */
export interface DeviceSummary {
  device_id: string;
  nickname: string;
  role: 'viewer' | 'operator';
  run_state: RunState;
  fuel: number | null;
  faults: string[];
  warnings: string[];
  connection_status: ConnectionStatus;
  /** Seconds since the last reading, calculated by the server. */
  age_s: number;
}

export interface MyDevicesResponse {
  count: number;
  devices: DeviceSummary[];
}

/** GET /api/devices/{id}/state */
export interface DeviceStateResponse {
  device_id: string;
  source: 'stored' | 'live';
  received_at: string;
  age_s: number;
  readings: {
    v: number;
    i: number;
    f: number;
    fuel: number;
    oil: 0 | 1 | 2;
    oil_state: OilState;
    t: number;
    vb: number;
    soc_pct: number | null;
    soc_reliable: boolean;
    load_pct: number | null;
  };
  status: {
    run: 0 | 1 | 2 | 3 | 4;
    run_state: RunState;
    flt: number;
    faults: string[];
    warnings: string[];
  };
  link: {
    rssi: number | null;
    connection_status: ConnectionStatus;
    last_status_change: string | null;
    seq: number;
    sv: number;
  };
}

/** POST /api/devices/{id}/command */
export type CommandName = 'start' | 'stop' | 'reset_fault';

export interface CommandRequest {
  command: CommandName;
  /** UUID created by the app for each tap; passed through to the device and CommandLog. */
  command_id: string;
}
