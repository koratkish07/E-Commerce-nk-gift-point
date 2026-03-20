const Order = require("../models/Ordermodel");
const Cart = require("../models/Cartmodel");
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product", "name price");

    res.json({
      count: orders.length,
      orders
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ user: userId })
      .populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    // validate items and calculate total
    let totalAmount = 0;
    const orderProducts = [];

    for (const item of cart.items) {
      if (!item.product) {
        return res.status(400).json({ error: "Cart contains a product that no longer exists. Remove stale item and retry." });
      }
      if (typeof item.product.price !== "number") {
        return res.status(400).json({ error: "Cart contains a product with invalid price. Remove item and retry." });
      }

      totalAmount += item.product.price * item.quantity;
      orderProducts.push({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      });
    }

    // create order
    const order = new Order({
      user: userId,
      products: orderProducts,
      totalAmount
    });

    await order.save();

    // clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      msg: "Order placed successfully",
      order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllOrders , placeOrder };