// controllers/reviews.js
const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createreview = async (req, res) => {
  const { id } = req.params; // listing id from /listings/:id/reviews

  const foundListing = await Listing.findById(id);
  if (!foundListing) {
    req.flash?.("error", "Listing not found");
    return res.redirect("/listings");
  }

  // validate incoming review data
  if (!req.body || !req.body.review) {
    req.flash?.("error", "Invalid review data");
    return res.redirect(`/listings/${id}`);
  }

  const newReview = new Review(req.body.review);
  // optional: if you want to attach the currently logged-in user as author
  // if (req.user) newReview.author = req.user._id;

  await newReview.save();
  // push the id (safer & clearer)
  foundListing.reviews.push(newReview._id);
  await foundListing.save();

  req.flash?.("success", "Review added");
  res.redirect(`/listings/${foundListing._id}`);
};

module.exports.destroyreview = async (req, res) => {
  const { id, reviewId } = req.params;

  // Remove reference from listing
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

  // Remove review doc
  await Review.findByIdAndDelete(reviewId);

  req.flash?.("success", "Review deleted");
  res.redirect(`/listings/${id}`);
};
