// app.js

const express = require("express");
const app = express();
const indexRouter = require("./routes/indexRouter");
const categoryRouter = require("./routes/categoryRouter");
const newRouter = require("./routes/newRouter");
const links = require("./links/links");
const { loadCategories } = require("./cache/categories");
const { loadWrestlers } = require("./cache/wrestlers");
const { loadPromotions } = require("./cache/promotions");
const { loadConditions } = require("./cache/conditions");
const CustomNotFoundError = require("./errors/CustomNotFoundError");
const path = require("node:path");

// Defining public assets directory and serving static files
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

// Parsing form submissions to allow form data to be available in req.body
app.use(express.urlencoded({ extended: true }))

// Configuring EJS views amd template engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Configuring currentPath variable to dynamically highlight navigation link corresponding to the current path
app.use((req, res, next) => {
    res.locals.currentPath = req.path;
    next();
});

// Connecting routers to paths
app.use("/", indexRouter);
app.use("/", categoryRouter);
app.use("/", newRouter);

// Handling requests for pages that don't exist
app.use((req, res, next) => {
    next(new CustomNotFoundError("Page not found!"));
})

// Error-handling middleware goes last
app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.statusCode || 500).render("404", {
        links: links,
        title: "Something went wrong!",
        message: err.message,
    });
});

// Railway configuration
const PORT = process.env.PORT || 3000;

async function startServer() {
    // Caches database queries into resuable variables to prevent constant querying.
    await loadCategories();
    await loadWrestlers();
    await loadPromotions();
    await loadConditions();

    app.listen(PORT, "0.0.0.0", (error) => {
        // This is important!
        // Without this, any startup errors will silently fail
        // instead of giving you a helpful error messsage.
        if (error) {
            throw error;
        }
        console.log(`Express app - listeninng on port ${PORT}!`);
    });
}

startServer();