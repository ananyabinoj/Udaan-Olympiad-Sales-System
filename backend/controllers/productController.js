import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
};

export const createOrUpdateProduct = async (req, res) => {
  try {
    const { name, price } = req.body;
    const product = await Product.findOneAndUpdate(
      { name },
      { price, isActive: true },
      { upsert: true, new: true }
    );
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product pricing', error: error.message });
  }
};

export const listAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error listing products', error: error.message });
  }
};
