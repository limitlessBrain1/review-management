const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Review = require("../models/Review");


/* ---------------------------------
   ADD NEW REVIEW
----------------------------------*/

router.post("/", async (req, res) => {

  try {

    const review = new Review({
      storeId: req.body.storeId,
      rating: req.body.rating,
      comment: req.body.comment
    });

    const savedReview = await review.save();

    res.status(201).json(savedReview);

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Error creating review" });

  }

});


/* ---------------------------------
   GET REVIEWS FOR A STORE
----------------------------------*/

router.get("/store/:storeId", async (req, res) => {

  try {

    const reviews = await Review.find({
      storeId: req.params.storeId
    }).sort({ createdAt: -1 });

    res.json(reviews);

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Error fetching reviews" });

  }

});


/* ---------------------------------
   GET AVERAGE RATING OF STORE
----------------------------------*/

router.get("/rating/:storeId", async (req, res) => {

  try {

    const storeObjectId = new mongoose.Types.ObjectId(req.params.storeId);

    const result = await Review.aggregate([
      {
        $match: { storeId: storeObjectId }
      },
      {
        $group: {
          _id: "$storeId",
          avgRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 }
        }
      }
    ]);

    if (result.length === 0) {
      return res.json({
        avgRating: 0,
        totalReviews: 0
      });
    }

    res.json(result[0]);

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Error calculating rating" });

  }

});


module.exports = router;