// Opens URL
const open = (...args) => import('open').then(m => m.default(...args));
// Creates the web server that is to be used to display the portfolio
const http = require("http");
// Gives node.js permission to access files on the drive
const fs = require("fs");
// Navigates through file locations
const path = require("path");

// creates the server and defines that will run in it
const server = http.createServer((req, res) => {

    // checks if the user is asking for home page (the root "/")
    if (req.url === "/") {

        // Reads the visitor count from the visitors.json file
        fs.readFile("visitors.json", (err, data) => {

            // Allows the JSON data to be a usable object
            let visitors = JSON.parse(data);

            // Adds 1 to the count
            visitors.count++;

            // Saves the updated count back to the visitors.json file
            fs.writeFile("visitors.json", JSON.stringify(visitors), () => {

                // Reads and send the HTML file
                fs.readFile("index.html", (err, data) => {
                    if (err) {
                        // Gives an error(404) if a file is missing
                        res.writeHead(404, {"Content-Type": "text/plain"});
                        res.write("File not Found");
                        res.end();    
                    }
                    else {
                        // Sends the html data for s succesful run
                        res.writeHead(200, {"Content-Type": "text/html"});
                        res.write(data);
                        res.end();
                    }
                });
            });
        });
    }

    // Sends the visitor count to the page when requested by script.js
    else if (req.url === "/visitors") {
        fs.readFile("visitors.json", (err, data) => {
            res.writeHead(200, {"Content-Type": "application/json"});
            res.end(data);
        });
    }

    // allows the CSS stylesheet to be implemented
    else if (req.url === "/styles.css") {
        // Loads the CSS file for the portfilio
        fs.readFile("styles.css", (err, data) => {
            res.writeHead(200, {"Content-Type": "text/css"});
            res.write(data);
            res.end();
        });
    }

    // allows Javascript to be implemented
    else if (req.url === "/script.js") {
        // loads script.js
        fs.readFile("script.js", (err, data) => {
            res.writeHead(200, {"Content-Type": "text/javascript"});
            res.write(data);
            res.end();
        });
    }

    // IMAGE SECTION:
    // this code loads all the desired images
    else if (req.url.startsWith("/images/")) {
        // Use path.join to create a safe path to the file
        const imagePath = path.join(__dirname, req.url);

        fs.readFile(imagePath, (err, data) => {
            if (err) {
                res.writeHead(404, {"Content-Type": "text/plain"});
                res.end("Image not found");
            } else {
                // This determines if it's a .png, .jpg, etc.
                const ext = path.extname(imagePath).toLowerCase();
                let contentType = "image/png"; // default
                if (ext === ".jpg" || ext === ".jpeg") contentType = "image/jpeg";
                if (ext === ".gif") contentType = "image/gif";

                res.writeHead(200, {"Content-Type": contentType});
                res.end(data);
            }
        });
    }
});

// Starts the server and keeps the server open for any visitors
server.listen(3001, () => {
    console.log("Server running at http://localhost:3001");
    open('http://localhost:3001');
});
