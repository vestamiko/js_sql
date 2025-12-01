const mongoose = require("mongoose");

const shoppingListSchema = new mongoose.Schema({
    name: String, 
    quantity: Number,
    category: String,
    date: {type: Date, default: Date.now},
});

module.exports = mongoose.model("ShoppingList", shoppingListSchema);