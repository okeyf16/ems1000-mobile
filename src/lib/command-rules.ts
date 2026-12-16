/**
 * Which command button the Generator detail screen shows, and whether it's enabled.
 * Rules from the API contract (v0.3, "App rules" under /command):
 * - Disabled when the device is Offline (connection status) — data age never disables it.
 * - Disabled while a command is in flight.
 * - Fault → "Reset fault"; Running → "Stop"; Off → "Start"; Cranking/Stopping → wait.
 */
import type { ConnectionStatus, RunState } from '@/api/types';

export type PrimaryAction =
  | { kind: 'start' | 'stop' | 'reset_fault'; label: string; enabled: boolean }
  | { kind: 'wait'; label: string; enabled: false };

export function primaryAction(
  runState: RunState,
  connection: ConnectionStatus,
  commandInFlight = false,
): PrimaryAction {
  const online = connection === 'Online' && !commandInFlight;
  switch (runState) {
    case 'Fault':
      return { kind: 'reset_fault', label: 'Reset fault', enabled: online };
    case 'Running':
      return { kind: 'stop', label: 'Stop', enabled: online };
    case 'Off':
      return { kind: 'start', label: 'Start', enabled: online };
    case 'Cranking':
    case 'Stopping':
      return { kind: 'wait', label: 'Please wait…', enabled: false };
  }
}
