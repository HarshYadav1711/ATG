/**
 * Webpack configuration to suppress harmless warnings
 * These warnings are from dependencies and don't affect functionality
 */

const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);

  // Suppress warnings from react-navigation/drawer legacy implementation
  // These are harmless - the drawer works fine, it's just using legacy code paths
  // The drawer navigator uses legacy reanimated v1 APIs internally, but works fine
  const originalIgnoreWarnings = config.ignoreWarnings || [];
  
  config.ignoreWarnings = [
    ...originalIgnoreWarnings,
    // Suppress reanimated export warnings from drawer navigator
    {
      module: /node_modules\/@react-navigation\/drawer/,
    },
    {
      message: /export .* was not found in 'react-native-reanimated'/,
    },
  ];

  return config;
};
