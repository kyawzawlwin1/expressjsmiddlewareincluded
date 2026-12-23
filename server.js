const express = require("express");
const app = express();
const path = require("path");
const { logger } = require("./middleware/logEvents");
const errorHandler = require("./middleware/errorHandler");
const cors = require("cors");

const PORT = process.env.PORT || 4000;

app.use(logger);

//Cross origin Resource Sharing
const whitelist = [
  "https://www.google.com",
  "http://127.0.0.1:5500",
  "http://localhost:4000",
];

const corsOptions = {
  origin: (origin, callback) => {
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("not allowed by CORS"));
    }
  },
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.urlencoded({ extended: false }));

app.use(express.json());

app.use(express.static(path.join(__dirname, "/public")));
// 1. Home page
app.get(["/", "/index.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// 2. New page (notice the leading "/" and array for optional .html)
app.get(["/new-page", "/new-page.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "views", "new-page.html"));
});

// 3. Redirect old page -> new page
app.get(["/old-page", "/old-page.html"], (req, res) => {
  res.redirect(301, "/new-page.html"); // 302 by default
});

// 4. Inline route handlers
app.get(
  ["/hello", "/hello.html"],
  (req, res, next) => {
    console.log("attempted to load hello.html");
    next();
  },
  (req, res) => {
    res.send("Hello World!");
  },
);

// 5. Chaining route handlers
const one = (req, res, next) => {
  console.log("one");
  next();
};
const two = (req, res, next) => {
  console.log("two");
  next();
};
const three = (req, res) => {
  console.log("finished");
  res.send("Finished!"); // Must send a response at the end of the chain
};

app.get(["/chain", "/chain.html"], [one, two, three]);

// 6. Modern 404 catch-all (runs if no route above matched)
app.use((req, res) => {
  res.status(404);
  if (req.accepts("html")) {
    res.sendFile(path.join(__dirname, "views", "404.html"));
  } else if (req.accepts("json")) {
    res.json({ error: "404 Not Found" });
  } else {
    res.type("txt").send("404 Not Found");
  }
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
