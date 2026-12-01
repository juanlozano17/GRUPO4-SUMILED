const { defineConfig } = require("cypress");
const { merge } = require("mochawesome-merge");
const marge = require("mochawesome-report-generator");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    defaultCommandTimeout: 10000,
    retries: {
      runMode: 1,
      openMode: 0,
    },
    video: false,
    screenshotOnRunFailure: true,

    reporter: "mochawesome",
    reporterOptions: {
      reportDir: "cypress/reports/html",
      overwrite: false,
      html: false,
      json: true,
    },

    setupNodeEvents(on, config) {
      on("after:run", async () => {
        const jsonReport = await merge({
          files: ["cypress/reports/html/*.json"],
        });
        await marge.create(jsonReport, {
          reportDir: "cypress/reports/html",
          reportFilename: "reporte-cypress.html",
          reportTitle: "Reporte de Pruebas E2E - Cypress SUMILED",
          inline: true,
        });
        console.log("✅ Reporte HTML de Cypress generado exitosamente.");
      });
      return config;
    },
  },
});