const utils = require("./utilities");
const http = require("http");

const server = http.createServer((req, res) => {
  res.write(`Welcome to the Node.js home page`);
  res.end();
});

server.listen(3000, () => {
  utils.writeLogsSync("Server started on port 3000");
  console.log("Server is running on port 3000");
});
