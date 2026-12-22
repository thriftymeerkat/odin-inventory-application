// controllers/dbController.js

// Imports
const links = require("../links/links");
const { isValidCategory,  isValidWrestler, isValidPromotion, isValidCondition, isCategoryNameTaken, isValidItem } = require("./customValidations");
const { body, validationResult, matchedData} = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

// Helper functions
function createSlug(word) {
    return word.replace(/\s+/g, "_").toLowerCase();
}

function capitaliseWord(word) {
    return word.replace(/\s+/g, " ").replace(/(^\w|\s\w)(\S*)/g, (_,m1,m2) => m1.toUpperCase()+m2.toLowerCase())
}

function parseItemData(data) {
    const { name, description, category, wrestler, promotion, condition } = data;
    const autographed = data.autographed ?? false;
    const stock = parseInt(data.stock);
    let price = parseFloat(data.price);
    if (isNaN(price)) price = 0.00;
    return { name, description, category, wrestler, autographed, promotion, condition, stock, price };
}

// Validations
const validateItem = [
    body("name").trim()
        .isLength({ min: 1, max: 255 }).withMessage("Name must be between 1 and 255 characters."),
    body("description").trim()
        .isLength({ min: 0, max: 1000 }).withMessage("Description must be at most 1,000 characters."),
    body("category")
        .custom(async category => isValidCategory(category)).withMessage("Please select a valid category."),
    body("wrestler")
        .optional({ values: "falsy" }).custom(async wrestler => isValidWrestler(wrestler)).withMessage("Please select a valid wrestler."),
    body("autographed")
        .optional({ values: "falsy" }).isBoolean().toBoolean(),
    body("promotion")
        .optional({ values: "falsy" }).custom(async promotion => isValidPromotion(promotion)).withMessage("Please select a valid promotion."),
    body("condition")
        .notEmpty().withMessage("Please select a condition.").bail().custom(async condition => isValidCondition(condition)).withMessage("Please select a valid condition."),
    body("stock")
        .isInt({ min: 1 }).withMessage("Stock must be at least 1."),
    body("price")
        .optional({ values: "falsy" }).isFloat({ min: 0.00, max: 99999999.99 }).withMessage("Price must be between 0.01 and 99999999.99.").isFloat({ decimal_digits: '1,2' }).withMessage("Price must be at most 2 decimal places."),
];

const validateCategory = [
    body("name").trim()
        .isLength({ min: 1, max: 255 }).withMessage("Name must be between 1 and 255 characters.").bail().custom(async category => isCategoryNameTaken(category)).withMessage("Category already exists."),
];

const validateDeleteCategory = [
    body("name").trim()
        .isLength({ min: 1, max: 255 }).withMessage("Name must be between 1 and 255 characters.").bail().custom(async category => isValidCategory(category)).withMessage("Please select a valid category."),
]

const validateDeleteItem = [
    body("id").trim()
        .isInt({ min: 1 }).withMessage("ID must be an integer.").bail().custom(async item => isValidItem(item)).withMessage("Please select a valid item."),
]

// Controllers
async function getAllCategories(req, res) {
    const categories = await db.getAllCategories();
    res.render("index", {
        title: "Categories",
        links: links,
        categories: categories,
    });
};

async function getCategoryItems(req, res, next) {;
    const { categorySlug } = req.params;
    const category = await db.getCategoryBySlug(categorySlug);

    if (!category) {
        return next(new CustomNotFoundError("Category not found!"))
    }

    const items = await db.getCategoryItems(category.id);

    items.forEach(item => {
        item.price = Number(item.price).toLocaleString();
    })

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
    const categories = await db.getAllCategories();
    const wrestlers = await db.getAllWrestlers();
    const promotions = await db.getAllPromotions();
    const conditions = await db.getAllConditions();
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
            const categories = await db.getAllCategories();
            const wrestlers = await db.getAllWrestlers();
            const promotions = await db.getAllPromotions();
            const conditions = await db.getAllConditions();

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
        const { name, description, category, wrestler, autographed, promotion, condition, stock, price } = parseItemData(matchedData(req));

        await db.insertItem(name, description, category, wrestler, autographed, promotion, condition, stock, price);

        const slug = await db.getCategorySlug(category);

        res.redirect(`/category/${slug.slug}`);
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

        res.redirect("/");
    }
]

const updateCategory = [
    validateCategory,

    async (req, res, next) => {
        const { categorySlug } = req.params;

        const category = await db.getCategoryBySlug(categorySlug);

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

        res.redirect(`/category/${slug}`);
    }
]

const deleteCategory = [
    validateDeleteCategory,

    async (req, res, next) => {
        const { categorySlug } = req.params;

        const category = await db.getCategoryBySlug(categorySlug);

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
        await db.deleteCategory(name);

        res.redirect(`/`);
    }
]

async function getEditItem(req, res, next) {
    const { itemId } = req.params;

    if (!Number.isInteger(parseInt(itemId))) {
        return next(new CustomNotFoundError("Item not found!"))
    }

    const item = await db.getItembyIdForEdit(itemId);

    if (!item) {
        return next(new CustomNotFoundError("Item not found!"))
    }

    const categories = await db.getAllCategories();
    const wrestlers = await db.getAllWrestlers();
    const promotions = await db.getAllPromotions();
    const conditions = await db.getAllConditions();
    res.render("editItem", {
        title: "Edit Item",
        links: links,
        item: item,
        categories: categories,
        wrestlers: wrestlers,
        promotions: promotions,
        conditions: conditions,
        errors: [],
    });
}

const editItemPost = [
    validateItem,

    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const categories = await db.getAllCategories();
            const wrestlers = await db.getAllWrestlers();
            const promotions = await db.getAllPromotions();
            const conditions = await db.getAllConditions();

            return res.status(400).render("editItem", {
                title: "Edit Item",
                links: links,
                categories: categories,
                wrestlers: wrestlers,
                promotions: promotions,
                conditions: conditions,
                errors: errors.array(),
            });
        }

        const { itemId } = req.params;

        const { name, description, category, wrestler, autographed, promotion, condition, stock, price } = parseItemData(matchedData(req));

        await db.updateItem(itemId, name, description, category, wrestler, autographed, promotion, condition, stock, price);

        const slug = await db.getCategorySlug(category);

        res.redirect(`/category/${slug.slug}`);
    }
]

const deleteItemPost = [
    validateDeleteItem,

    async (req, res, next) => {
        const { itemId } = req.params;
        const result = await db.getCategorySlugViaItemId(itemId);
        const categorySlug = result.slug;
        const category = await db.getCategoryBySlug(categorySlug);

        if (!category) {
            return next(new CustomNotFoundError("Category not found!"))
        }

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            const items = await db.getCategoryItems(category.id);

            return res.status(400).render("category", {
                title: category.name,
                slug: itemId,
                links: links,
                items: items,
                errors: errors.array(),
            });
        }

        const { id } = matchedData(req);
        await db.deleteItem(id);
        res.redirect(`/category/${categorySlug}`);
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
    deleteCategory,
    getEditItem,
    editItemPost,
    deleteItemPost,
}