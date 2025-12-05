// BLyk2O4FL0k1FaYr
// mongodb+srv://vestamikolajunaite_db_user:BLyk2O4FL0k1FaYr@cluster0.xlq4tcn.mongodb.net/?appName=Cluster0
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

app.use(express.json());
app.use(cors());

mongoose.connect(
  "mongodb+srv://vestamikolajunaite_db_user:BLyk2O4FL0k1FaYr@cluster0.xlq4tcn.mongodb.net/?appName=Cluster0"
).then(()=>console.log("connected to database"))
.catch((err) => console.log(err));

//////////////////////
const { createShoppingList, getAllShoppingList, findOneShoppingList, updateOneShoppingList, deleteOneShoppingList } = require("./shoppingListControllers.js");

app.post("/shoppinglist", createShoppingList);
app.get("/shoppinglist", getAllShoppingList);
app.get("/shoppinglist/:idCode", findOneShoppingList);
app.put("/shoppinglist/:id", updateOneShoppingList);
app.delete("/shoppinglist/:id", deleteOneShoppingList);

// /////
app.listen(3000, () => {
  console.log(`Server is running on 3000`);
});