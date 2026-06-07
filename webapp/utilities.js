const fs = require("fs");
const path = require("path");

class Utilities {
  constructor() {}

  readName(name) {
    return name;
  }

  readTutorial(tutorial) {
    return tutorial;
  }

  writeLogsSync(message) {
    fs.appendFileSync(
      path.join(__dirname, "../content", "log_file.txt"),
      `${new Date().toISOString()} - Log: ${message}\n`,
      { flag: "a" },
    );
  }

  writeLogsAsync(message) {
    fs.appendFile(
      path.join(__dirname, "../content", "log_file.txt"),
      `${new Date().toISOString()} - Log: ${message}\n`,
      { flag: "a" },
      (err) => {
        if (err) {
          console.error("Error writing to log file:", err);
        }
      },
    );
  }
}

module.exports = new Utilities();
