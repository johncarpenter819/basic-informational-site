const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8080;

const server = http.createServer((req, res) =>{
    let filePath;
    let statusCode = 200;

    switch (req.url){
        case '/':
            filePath = path.join(__dirname, 'index.html');
            break;
        case '/about':
            filePath = path.join(__dirname, 'about.html');
            break;
        case '/contact-me':
            filePath = path.join(__dirname, 'contact-me.html');
            break;
        default:
            filePath = path.join(__dirname, '404.html');
            statusCode = 404;
            break;
    }

    fs.readFile(filePath, (err, data) => {
        if(err){
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error');
            return;
        }

        res.writeHead(statusCode, { 'Content-Type': 'text/html'});
        res.end(data);
    });
});

server.listen(port, () =>{
    console.log(`Server is running at http://localhost:${port}`);
});