// jest.config.js

/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  // Use the standard ts-jest preset
  preset: "ts-jest",

  // Specify the test environment
  testEnvironment: "node",

  // Tell Jest where to look for test files
  roots: ["<rootDir>/src"],

  setupFilesAfterEnv: ["<rootDir>/jest-setup.ts"],

  // A pattern to find test files
  testMatch: [
    "**/__tests__/**/*.+(ts|tsx|js)",
    "**/?(*.)+(spec|test).+(ts|tsx|js)",
  ],

  // Automatically clear mock calls and instances between every test
  clearMocks: true,
};
