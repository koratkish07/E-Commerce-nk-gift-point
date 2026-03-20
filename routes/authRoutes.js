const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authcontroller");
const { verifyToken , isAdmin} = require("../middleware/authMiddleware");
const {createProduct , updateProduct , deleteProduct , getAllProducts} = require('../controllers/productcontroller');
const {getAllUsers} = require('../controllers/usercontroller');
const {getAllOrders , placeOrder} = require('../controllers/ordercontroller');
const {addToCart , getCart ,removeFromCart} = require('../controllers/addtocartcontroller');
router.post("/register", register);
router.post("/login", login);


router.get("/protected", verifyToken, (req, res) => {
  res.json({ msg: "You are authorized", user: req.user });
});

router.post("/add-product", verifyToken, isAdmin, createProduct);
router.put("/update-product/:id", verifyToken, isAdmin, updateProduct);
router.delete("/delete-product/:id", verifyToken, isAdmin, deleteProduct);
router.get("/products", getAllProducts);
router.get("/getallusers" , verifyToken , isAdmin , getAllUsers);
router.get("/orders", verifyToken, isAdmin, getAllOrders);
router.post("/add-to-cart", verifyToken, addToCart);
router.get("/cart", verifyToken, getCart);
router.delete("/remove-from-cart/:productId", verifyToken, removeFromCart);
router.post("/place-order", verifyToken, placeOrder);
module.exports = router;