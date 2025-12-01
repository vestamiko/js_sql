const ShoppingList = require("./shoppingListModel.js");
console.log(ShoppingList);

// create shoppingList
// POST /shoppingList
const createShoppingList = async (req, res) => {
  try {
    const { name, quantity, category } = req.body;

    if (!name || !quantity || !category) {
      return res.status(400).json({ err: "All fields must be filled" });
    }
    const result = await ShoppingList.create({ name, quantity, category });
    res.status(200).json({ message: "Shopping list created", data: result });
  } catch (err) {
    console.error("error happened while record was created", err);
    res.status(500).json({ error: "internal server error happened" });
  }
};

/// READ
// GET all /shoppingList
const getAllShoppingList = async (req, res) => {
    try {
        console.log("test")
    const shoppingList = await ShoppingList.find();

    if (!shoppingList) {
      return res.status(400).json({ message: "no shopping list found" });
    }
    res.status(200).json(shoppingList);
  } catch (err) {
    console.error("error happened while record was created", err);
    res.status(500).json({ error: "internal server error happened" });
  }
 };

// READ
// GET one /shoppingList/:id
const findOneShoppingList = async (req, res) => {
  try {
    const { idCode } = req.params;

    if (!idCode) {
      return res.status(400).json({ message: "no id found" });
    }
    const shoppingList = await ShoppingList.findById(idCode);

    if (!shoppingList) {
      return res.status(400).json({ message: "no shopping list found" });
    }
    res.status(200).json(shoppingList);
  } catch (err) {
    console.error("error happened while record was created", err);
    res.status(500).json({ error: "internal server error happened" });
  }
};

// UPADTE
// PUT /shoppingList/:idCode

const updateOneShoppingList = async (req, res) => {
  try {
    const { id } = req.params;

    if (
      !req.body.name ||
      req.body.quantity === undefined ||
      !req.body.category
    ) {
      return res.status(400).json({ err: "All fields must be filled" });
    }

    const getShoppingList = await ShoppingList.findById(id);
    if (!getShoppingList) {
      return res.status(400).json({ message: "no shopping list found" });
    }

    getShoppingList.name = req.body.name;
    getShoppingList.quantity = req.body.quantity;
    getShoppingList.category = req.body.category;

    const result = await getShoppingList.save();

    res.status(200).json(result);
  } catch (err) {
    console.error("error happened while record was created", err);
    res.status(500).json({ error: "internal server error happened" });
  }
};

/// DELETE
/// DELETE /shoppingList/:idCode
const deleteOneShoppingList = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await ShoppingList.findByIdAndDelete(id);

    if (!result) {
      return res.status(400).json({ err: "Shopping list not found" });
    }
    res.status(200).json(result);
  } catch (err) {
    console.error("error happened while record was created", err);
    res.status(500).json({ error: "internal server error happened" });
  }
};

module.exports = {
  createShoppingList,
  getAllShoppingList,
  findOneShoppingList,
  updateOneShoppingList,
  deleteOneShoppingList,
};
