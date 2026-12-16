import { NativeTabs } from 'expo-router/native-tabs';

import { useColors } from '@/theme/use-colors';

/** Bottom tabs: My generators · Alerts · Settings. Icons: Material (Android) and SF Symbols (iOS). */
export default function TabsLayout() {
  const c = useColors();
  return (
    <NativeTabs
      backgroundColor={c.card}
      indicatorColor={c.border}
      labelStyle={{ default: { color: c.textSecondary }, selected: { color: c.accent } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Generators</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="bolt" sf="bolt.fill" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="alerts">
        <NativeTabs.Trigger.Label>Alerts</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="notifications" sf="bell.fill" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon md="settings" sf="gearshape.fill" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
