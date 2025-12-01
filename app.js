// BLyk2O4FL0k1FaYr
// mongodb+srv://vestamikolajunaite_db_user:BLyk2O4FL0k1FaYr@cluster0.xlq4tcn.mongodb.net/?appName=Cluster0
const express = require("express");
const app = express();
const mongoose = require("mongoose");

app.use(express.json());

mongoose.connect(
  "mongodb+srv://vestamikolajunaite_db_user:BLyk2O4FL0k1FaYr@cluster0.xlq4tcn.mongodb.net/?appName=Cluster0"
).then(()=>console.log("connected to database"))
.catch((err) => console.log(err));

//////////////////////
const { createShoppingList, getAllShoppingList, findOneShoppingList, updateOneShoppingList, deleteOneShoppingList } = require("./shoppingListControllers.js");

app.post("/shoppingList", createShoppingList);
app.get("/shoppingList", getAllShoppingList);
app.get("/shoppingList/:idCode", findOneShoppingList);
app.put("/shoppingList/:id", updateOneShoppingList);
app.delete("/shoppingList/:id", deleteOneShoppingList);

// /////
app.listen(3000, () => {
  console.log(`Server is running on 3000`);
});