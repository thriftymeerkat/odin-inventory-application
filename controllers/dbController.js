// controllers/dbController.js

const links = require("../links/links");
const { loadCategories, getCategories } = require("../cache/categories");
const { getWrestlers } = require("../cache/wrestlers");
const { getPromotions } = require("../cache/promotions");
const { getConditions } = require("../cache/conditions");
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

const validateItem = [
    body("name").trim()
        .isLength({ min: 1, max: 255 }).withMessage("Name must be between 1 and 255 characters."),
    body("description").trim()
        .isLength({ min: 0, max: 1000 }).withMessage("Description must be at most 1,000 characters."),
    body("category")
        .notEmpty().withMessage("Please select a category").bail().custom(value => getCategories().some(category => category.slug === value)).withMessage("Please select a valid category."),
    body("wrestler")
        .optional({ values: "falsy" }).custom(value => getWrestlers().some(wrestler => wrestler.name === value)).withMessage("Please select a wrestler."),
    body("promotion")
        .optional({ values: "falsy" }).custom(value => getPromotions().some(promotion => promotion.name === value)).withMessage("Please select a valid promotion."),
    body("condition")
        .notEmpty().withMessage("Please select a condition.").bail().custom(value => getConditions().some(condition => condition.name === value)).withMessage("Please select a valid condition."),
    body("stock")
        .isInt({ min: 1 }).withMessage("Stock must be at least 1."),
    body("price")
        .optional({ values: "falsy" }).isFloat({ min: 0.00 }).withMessage("Price must be at least 0.01.").isFloat({ decimal_digits: '1,2' }).withMessage("Price must be at most 2 decimal places."),
];

const validateCategory = [
    body("name").trim()
        .isLength({ min: 1, max: 255 }).withMessage("Name must be between 1 and 255 characters.").bail().custom(value => !getCategories().some(category => category.name.toLowerCase() === value.toLowerCase())).withMessage("Category already exists."),
];

const validateUpdateCategory = [
    body("name").trim()
        .isLength({ min: 1, max: 255 }).withMessage("Name must be between 1 and 255 characters.").bail().custom(value => !getCategories().some(category => category.name.toLowerCase() === value.toLowerCase())).withMessage("Category already exists."),
]


function createSlug(word) {
    return word.replace(/\s+/g, "_").toLowerCase();
}

function capitaliseWord(word) {
    return word.replace(/\s+/g, " ").replace(/(^\w|\s\w)(\S*)/g, (_,m1,m2) => m1.toUpperCase()+m2.toLowerCase())
}

async function getAllCategories(req, res) {
    const categories = getCategories();
    res.render("index", {
        title: "Categories",
        links: links,
        categories: categories,
    });
};

async function getCategoryItems(req, res, next) {;
    const { categorySlug } = req.params;
    const category = await db.getCategory(categorySlug);

    if (!category) {
        return next(new CustomNotFoundError("Category not found!"))
    }

    const items = await db.getCategoryItems(category.id);

    res.render("category", {
        title: category.name,
        slug: categorySlug,
        links: links,
        items: items,
        errors: [],
    });
};

async function createGet(req, res) {
    const forms = [
        {
            name: "Item",
            slug: "item",
        },
        {
            name: "Category",
            slug: "category",
        }
    ]

    res.render("new", {
        title: "New",
        links: links,
        forms: forms,
    });
};

async function createItemGet(req, res) {
    const categories = getCategories();
    const wrestlers = getWrestlers();
    const promotions = getPromotions();
    const conditions = getConditions();
    res.render("newItem", {
        title: "New Item",
        links: links,
        categories: categories,
        wrestlers: wrestlers,
        promotions: promotions,
        conditions: conditions,
        errors: [],
    });
}

async function createCategoryGet(req, res) {
    res.render("newCategory", {
        title: "New Category",
        links: links,
        errors: [],
    });
}

const createItemPost = [
    validateItem,
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            const categories = getCategories();
            const wrestlers = getWrestlers();
            const promotions = getPromotions();
            const conditions = getConditions();

            return res.status(400).render("newItem", {
                title: "New Item",
                links: links,
                categories: categories,
                wrestlers: wrestlers,
                promotions: promotions,
                conditions: conditions,
                errors: errors.array(),
            });
        }

        // Parse form data so it conforms to correct data types
        const { name, description, category, wrestler, promotion, condition } = matchedData(req);
        const autographed = data.autographed === 'true';
        const stock = parseInt(data.stock);
        let price = parseFloat(data.price);
        if (isNaN(price)) price = 0.00;

        await db.insertItem(name, description, category, wrestler, autographed, promotion, condition, stock, price);

        res.redirect("/");
    }
]

const createCategoryPost = [
    validateCategory,
    
        async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).render("newCategory", {
                title: "New Category",
                links: links,
                errors: errors.array(),
            });
        }

        const { name } = matchedData(req);
        const capitalisedName = capitaliseWord(name);
        const slug = createSlug(name);

        await db.insertCategory(capitalisedName, slug);

        loadCategories();
        res.redirect("/");
    }
]

const updateCategory = [
    validateUpdateCategory,

    async (req, res, next) => {
        const { categorySlug } = req.params;

        const category = await db.getCategory(categorySlug);

        if (!category) {
            return next(new CustomNotFoundError("Category not found!"))
        }

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            const items = await db.getCategoryItems(category.id);

            return res.status(400).render("category", {
                title: category.name,
                slug: categorySlug,
                links: links,
                items: items,
                errors: errors.array(),
            });
        }

        const { name } = matchedData(req);
        const capitalisedName = capitaliseWord(name);
        const slug = createSlug(name);

        await db.updateCategory(category.id, capitalisedName, slug);

        loadCategories();
        res.redirect(`/category/${slug}`);
    }
]

module.exports = {
    getAllCategories,
    getCategoryItems,
    createGet,
    createItemGet,
    createCategoryGet,
    createItemPost,
    createCategoryPost,
    updateCategory,
}