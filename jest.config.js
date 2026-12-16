// Tests run as Android (the pilot platform). See src/__tests__/app-smoke.test.tsx.
const preset = require('jest-expo/android/jest-preset');

module.exports = {
  preset: 'jest-expo/android',
  // jest-expo's list of packages to translate for the test runner, widened from
  // @sentry/react-native to all @sentry/* packages (it depends on @sentry/core).
  transformIgnorePatterns: preset.transformIgnorePatterns.map((p) =>
    p.replace('@sentry/react-native', '@sentry'),
  ),
};
