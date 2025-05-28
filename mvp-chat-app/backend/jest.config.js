module.exports = {
  testEnvironment: 'node',
  // Automatically clear mock calls and instances between every test
  clearMocks: true,
  // The directory where Jest should output its coverage files
  coverageDirectory: "coverage",
  // Indicates which provider should be used to instrument code for coverage
  coverageProvider: "v8",
  // A list of paths to directories that Jest should use to search for files in
  roots: [
    "<rootDir>/__tests__"
  ],
  // The paths to modules that run some code to configure or set up the testing environment before each test
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.js'], // If you need a setup file
};
