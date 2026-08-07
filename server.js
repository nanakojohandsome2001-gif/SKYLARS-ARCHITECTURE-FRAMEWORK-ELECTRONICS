const express = require('express');
const cors = require('cors');
const products = require('./products.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Base Server Status Healthcheck Route
app.get('/', (req, res) => {
    res.json({
        status: "Online",
        message: "Ghana Electronics & Appliances Inventory API Repository",
        available_endpoints: [
            "/api/products (GET)",
            "/api/products/:id (GET)",
            "/api/products/search?brand=...&category=... (GET)"
        ]
    });
});

// GET complete data array matrix
app.get('/api/products', (req, res) => {
    res.json(products);
});

// GET advanced filter route matching query parameters
app.get('/api/products/search', (req, res) => {
    const { brand, category } = req.query;
    let filteredResults = [...products];

    if (brand) {
        filteredResults = filteredResults.filter(p => 
            p.brand_retailer.toLowerCase() === brand.toLowerCase()
        );
    }
    if (category) {
        filteredResults = filteredResults.filter(p => 
            p.category.toLowerCase() === category.toLowerCase()
        );
    }

    res.json(filteredResults);
});

// GET single product by unique resource tracking id
app.get('/api/products/:id', (req, res) => {
    const targetProduct = products.find(p => p.id === req.params.id);
    if (!targetProduct) {
        return res.status(404).json({ error: "Target resource index not found." });
    }
    res.json(targetProduct);
});

app.listen(PORT, () => {
    console.log(`Server executing live on http://localhost:${PORT}`);
});
