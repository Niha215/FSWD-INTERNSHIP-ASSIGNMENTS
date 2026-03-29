const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, { "Content-Type": "text/html" });

    if (req.url === "/") {
        res.write(`
            <h1>Home Page</h1>
            <p>Welcome to my website </p>
            <a href="/about">Go to About</a><br>
            <a href="/contact">Go to Contact</a>
        `);
    } 
    else if (req.url === "/about") {
        res.write(`
            <h1>About Page</h1>
            <p>This website is created using Node.js HTTP module.</p>
            <p>It demonstrates simple routing without Express.</p>
            <a href="/">Back to Home</a>
        `);
    } 
    else if (req.url === "/contact") {
        res.write(`
            <h1>Contact Page</h1>
            <p>Email: example@gmail.com</p>
            <p>Phone: 9876543210</p>
            <a href="/">Back to Home</a>
        `);
    } 
    else {
        res.write("<h1>404 Page Not Found</h1>");
    }

    res.end();
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});