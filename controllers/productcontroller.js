const Product = require("../models/Productmodel");

const createProduct = async (req, res) => {
  try {
    const { name, price, description, category, image, stock } = req.body;

    if (!name || !price) {
      return res.status(400).json({ msg: "Name and price are required" });
    }

    const product = new Product({
      name,
      price,
      description,
      category,
      image,
      stock
    });

    await product.save();

    res.status(201).json({
      msg: "Product created successfully",
      product
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      req.body,
      { new: true } // return updated data
    );

    if (!updatedProduct) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json({
      msg: "Product updated successfully",
      product: updatedProduct
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json({
      msg: "Product deleted successfully"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.json({
      count: products.length,
      products
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = { createProduct , updateProduct , deleteProduct , getAllProducts};