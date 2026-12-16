import { describe, expect, it } from '@jest/globals';

import { primaryAction } from '../command-rules';

describe('primaryAction — which button the generator screen shows', () => {
  it('offers Start when Off and online', () => {
    expect(primaryAction('Off', 'Online')).toEqual({ kind: 'start', label: 'Start', enabled: true });
  });

  it('offers Stop when Running', () => {
    expect(primaryAction('Running', 'Online')).toMatchObject({ kind: 'stop', enabled: true });
  });

  it('offers Reset fault (not Start) when in Fault', () => {
    expect(primaryAction('Fault', 'Online')).toMatchObject({ kind: 'reset_fault', enabled: true });
  });

  it.each(['Cranking', 'Stopping'] as const)('makes the user wait while %s', (state) => {
    expect(primaryAction(state, 'Online')).toMatchObject({ kind: 'wait', enabled: false });
  });

  it.each(['Off', 'Running', 'Fault'] as const)('disables the button when the device is Offline (%s)', (state) => {
    expect(primaryAction(state, 'Offline').enabled).toBe(false);
  });

  it('disables the button while a command is in flight', () => {
    expect(primaryAction('Off', 'Online', true).enabled).toBe(false);
  });
});
