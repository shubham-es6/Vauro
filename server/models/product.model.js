import mongoose from "mongoose";

const reviewSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "User's ID is required"],
      ref: "UserModel",
    },
    name: {
      type: String,
      required: [true, "User name is required"],
    },

    rating: {
      type: Number,
      required: [true, "Review rating is required"],
      default: 0,
    },

    comment: {
      type: String,
      required: [true, "User's comment is required"],
    },
  },
  {
    timestamp: true,
  },
);

const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "User's ID is required"],
      ref: "UserModel",
    },

    name: {
      type: String,
      required: [true, "Product name is required"],
    },

    price: {
      type: Number,
      required: [true, "Product price required"],
    },

    description: {
      type: String,
      required: [true, "Product description is required"],
    },

    image: {
      type: String,
      required: [true, "Product image is required"],
    },

    category: {
      type: String,
      required: [true, "Product category name is required"],
    },

    brand: {
      type: String,
      required: [true, "Product brand name is required"],
    },

    countInStock: {
      type: Number,
      required: [true, "Product count in stock is required"],
      default: 0,
    },

    countInStock: {
      type: Number,
      required: [true, "Product rating is required"],
      default: 0,
    },

    content: {
      type: String,
      required: [true, "Product content is required"],
    },
    reviews: [{ reviewSchema }],
  },
  {
    timestamp: true,
    collection: "products",
  },
);

const ProductModel = mongoose.model("ProductModel", productSchema);

export default ProductModel;
