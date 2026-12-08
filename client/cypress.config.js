import { defineConfig } from "cypress";

// Run the app first (npm run dev from the client folder), then: npm run cy:open  or  npm run cy:run
// To test the deployed site:  npx cypress run --config baseUrl=https://YOUR-APP.onrender.com
export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    supportFile: false,
    specPattern: "cypress/e2e/**/*.cy.js",
    viewportWidth: 1280,
    viewportHeight: 800,
    video: true, // "cypress run" saves an .mp4 recording in cypress/videos
    screenshotOnRunFailure: true,
  },
});
