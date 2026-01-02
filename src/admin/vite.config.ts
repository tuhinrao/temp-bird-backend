import { mergeConfig, type UserConfig } from "vite";

export default (config: UserConfig): UserConfig => {
  // Important: always return the modified config
  return mergeConfig(config, {
    resolve: {
      alias: {
        "@": "/src",
      },
    },
    server: {
      // allow opening the admin from these hosts
      allowedHosts: [
        "localhost",
        "127.0.0.1",
        "birdwatchadmin.tuhinrao.com",
      ],
    },
  });
};
