const Review = require("../models/Review");

exports.addReview = async (req, res) => {

  try {

    const review = await Review.create(req.body);

    res.json(review);

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getReviews = async (req, res) => {

  try {

    const reviews = await Review.find({
      storeId: req.params.storeId
    });

    res.json(reviews);

  } catch (error) {
    res.status(500).json(error);
  }
};