const http = require('http');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    let fileName = req.url === "/" ? "index.html" : req.url;

    let filePath = path.join(__dirname, "public", fileName);

    let ext = path.extname(filePath);

    let contentType = "text/html";

    if (ext === ".css") {
        contentType = "text/css";
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            fs.readFile(path.join(__dirname, 'public', '404.html'), (error, content404) => {
                res.writeHead(404, { "Content-Type": "text/html" });
                res.end(content404);
            });
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
        }
    });
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});