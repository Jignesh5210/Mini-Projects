const http = require('http')
const PORT = 5000;
const connectDB = require('./lib/mongodb')
const handleRequest = require('./api')

connectDB();

const server = http.createServer((req, res) => {
    handleRequest(req, res);
});

server.listen(PORT, () => {
    console.log(`Server is listening on PORT :- http://localhost:${PORT}`)
})