const express = require("express");
const router = express.Router();
const listing = require("../models/listing.js");
const path = require("path");
const multer = require("multer");
const { isLoggedIn } = require("../middleware.js");
const listingController = require("../controllers/listings.js");

// ✅ Multer local storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads")); // Files go to /uploads
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // Unique name
  },
});

const upload = multer({ storage });

// ✅ Async error wrapper
function wrapAsync(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch(next);
  };
}

// ✅ Routes
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("image"),
    wrapAsync(listingController.createListing)
  );

// ✅ New listing form
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    upload.single("image"),
    wrapAsync(listingController.updateListings)
  )
  .delete(isLoggedIn, wrapAsync(listingController.deleteListings));

// ✅ Edit form
router.get("/:id/edit", isLoggedIn, wrapAsync(listingController.editForm));

module.exports = router;
