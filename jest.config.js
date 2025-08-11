export default {
    collectCoverage: true,
    collectCoverageFrom: [
      "src/**/*.js",
      "!src/**/index.js",
      "!**/node_modules/**",
      "!src/infrastructure/migrations/**"
    ],
    coverageDirectory: "coverage",
    coverageReporters: ["html", "text"],
  
    setupFiles: ['<rootDir>/jest.setup.js'], 
  
    testEnvironment: "node",  
  };
  