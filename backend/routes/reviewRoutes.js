const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

router.post("/",async(req,res)=>{

try{

const review = new Review(req.body);
await review.save();

res.json(review);

}catch(err){

res.status(500).json(err);

}

});

router.get("/:storeId",async(req,res)=>{

const reviews = await Review.find({
storeId:req.params.storeId
});

res.json(reviews);

});

module.exports = router;