/**
 * EMS-1000 colour palette.
 * Rule: status is always shown with colour AND an icon/label, never colour alone.
 */

export const Brand = {
  primary: '#0B3D5C', // deep blue — headers, primary buttons
  primaryText: '#FFFFFF',
} as const;

export const Palette = {
  light: {
    text: '#0F1720',
    textSecondary: '#5B6573',
    background: '#F5F7FA',
    card: '#FFFFFF',
    border: '#DDE3EA',
    accent: '#0B3D5C', // selected tab, highlighted choice
    noteBg: '#FFF4E0', // "skeleton / placeholder" banners
    noteText: '#6B4000',
    faultBg: '#FDECEC', // fault warning box
    faultText: '#C62828',
  },
  dark: {
    text: '#F2F5F8',
    textSecondary: '#A3ADB9',
    background: '#0E141B',
    card: '#18212B',
    border: '#2A3542',
    accent: '#7FB8E0',
    noteBg: '#2E2410',
    noteText: '#F2C879',
    faultBg: '#3A1A1A',
    faultText: '#FF8A80',
  },
} as const;

/** Run-state colours (matches the contract: Running green, transitions amber, Fault red, Off grey). */
export const StateColors = {
  running: '#1E8E3E',
  transition: '#C77700',
  fault: '#C62828',
  off: '#6B7280',
  offline: '#6B7280',
} as const;

export type Scheme = keyof typeof Palette;
