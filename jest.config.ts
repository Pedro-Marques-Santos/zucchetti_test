import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "jsdom",

  setupFiles: ["<rootDir>/src/test/jest.polyfills.ts"],
  setupFilesAfterEnv: ["<rootDir>/src/test/setupTests.ts"],

  moduleFileExtensions: ["ts", "tsx", "js", "jsx"],

  testMatch: ["**/__tests__/**/*.test.(ts|tsx)"],

  moduleNameMapper: {
    "\\.(css|scss|sass)$": "identity-obj-proxy",
  },
};

export default config;
