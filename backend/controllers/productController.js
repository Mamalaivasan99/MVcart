const Product = require("../models/productModel");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncError = require('../middlewares/catchAsyncError');
const APIFeatures = require("../utils/apiFeatures");
 
// Get Products - /api/v1/products
exports.getProducts = async (req, res, next) => {
      const resPerPage =2
      const apiFeatures = new APIFeatures(Product.find(), req.query).search().filter().paginate(resPerPage)
  const products = await apiFeatures.query;
  res.status(200).json({
    success: true,
    counts: products.length,
    products,
  });
};

// Create Product - /api/v1/product/new
exports.newProduct = catchAsyncError(async (req, res, next) => {

  req.body.user = req.user.id;

  const product = await Product.create(req.body);
  res.status(201).json({
    success: true,
    product,
  });
});

// Get Single Product - /api/v1/product/681f77f47360beca7ad1fee0
exports.getSingleProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
      return next(new ErrorHandler(404, "Product not found"))
  }

  res.status(201).json({
    success: true,
    product,
  });
};

// Update Product - /api/v1/product/681f77f47360beca7ad1fee0

exports.updateProduct = async (req, res, next) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404).json({
      success: false,
      message: "product not found",
    });
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(201).json({
    success: true,
    product,
  });
};

exports.deleteProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  await product.deleteOne();
  res.status(200).json({
    success: true,
    message: "Product Deleted",
  });
};
