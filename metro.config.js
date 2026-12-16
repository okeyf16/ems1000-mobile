// Metro bundles the app's JavaScript. Sentry's version of the default Expo config adds
// Debug IDs to bundles so crash reports point at the right lines of our code.
// https://docs.sentry.io/platforms/react-native/guides/expo/
const { getSentryExpoConfig } = require('@sentry/react-native/metro');

module.exports = getSentryExpoConfig(__dirname);
