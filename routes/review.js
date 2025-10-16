// routes/review.js
const express = require("express");
const router = express.Router({ mergeParams: true });
const reviewController = require("../controllers/reviews");

// simple async wrapper if you don't have one globally
function wrapAsync(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

router.post("/", wrapAsync(reviewController.createreview));
router.delete("/:reviewId", wrapAsync(reviewController.destroyreview));

module.exports = router;
