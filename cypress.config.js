const { defineconfg } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl:  "https://opensource-demo.orangehrmlive.com/web/index.php",
    viewportWidth: 1280,
    viewportHeitght: 720,
    settupNodeEvents(on, config) {
    }
  }
})