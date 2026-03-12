const mongoose = require("mongoose");

const storeSchema = new mongoose.Schema(
{ 
  image:{
  type:String
},
  name: {
    type: String,
    required: true
  },
  location: {
    type: String
  },
  description: {
    type: String
  }
},
{ timestamps: true }
);

module.exports = mongoose.model("Store", storeSchema);

