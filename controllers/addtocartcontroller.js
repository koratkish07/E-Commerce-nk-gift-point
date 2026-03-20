const Cart = require("../models/Cartmodel");
const mongoose = require("mongoose");
const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity = 1 } = req.body;

    let cart = await Cart.findOne({ user: userId });

    // if cart doesn't exist
    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [{ product: productId, quantity }]
      });
    } else {
      // check if product already in cart

      const productObjectId = new mongoose.Types.ObjectId(productId);

      
      const itemIndex = cart.items.findIndex(
        item => item.product.toString() === productObjectId.toString()
      );

      if (itemIndex > -1) {
        // update quantity
        cart.items[itemIndex].quantity += quantity;
      } else {
        // add new product
        cart.items.push({ product: productObjectId, quantity });
      }
    }

    await cart.save();

    res.json({ msg: "Product added to cart", cart });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ user: userId })
      .populate("items.product", "name price image");

    if (!cart) {
      return res.json({ msg: "Cart is empty", items: [] });
    }

    res.json(cart);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const productId = req.params.productId;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ msg: "Cart not found" });
    }
    // filter out the product
    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    await cart.save();

    res.json({
      msg: "Product removed from cart",
      cart
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
module.exports = { addToCart , getCart , removeFromCart };