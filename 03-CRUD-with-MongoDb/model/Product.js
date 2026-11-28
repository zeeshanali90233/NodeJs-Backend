const mongoose=require("mongoose");

const productSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
  },
  price: {  
    type: Number,
  },
  imageUrl: {
    type: String,
  },
  desc: {
    type: String,
  },
});

module.exports = mongoose.model("Product", productSchema);

