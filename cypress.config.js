const { defineConfig } = require('cypress')


module.exports = defineConfig({
  e2e: {
  baseUrl: 'https://opensource-demo.orangehrmlive.com',
  specPattern: 'cypress/e2e/**/*.spec.js',
  supportFile: 'cypress/support/commands.js',
  defaultCommandTimeout: 8000,
  watchForFileChanges: false
  }
})