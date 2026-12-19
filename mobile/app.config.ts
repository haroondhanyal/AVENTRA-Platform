import type { ExpoConfig, ConfigContext } from "expo/config";
import { withAndroidManifest, type ConfigPlugin } from "expo/config-plugins";

const withDevelopmentHttpAccess: ConfigPlugin = (config) => withAndroidManifest(config, (mod) => {
  const application = mod.modResults.manifest.application?.[0];
  if (application) {
    application.$["android:usesCleartextTraffic"] = process.env.APP_ENV === "production" ? "false" : "true";
  }
  return mod;
});

export default ({ config }: ConfigContext): ExpoConfig => withDevelopmentHttpAccess(config as ExpoConfig);
