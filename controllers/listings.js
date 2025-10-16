const listing = require("../models/listing");

module.exports.index = async (req, res) => {
  const { q } = req.query; // read search query
  let allListing;

  if (q) {
    allListing = await listing.find({
      $or: [
        { title: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } },
        { country: { $regex: q, $options: "i" } }
      ]
    });
  } else {
    allListing = await listing.find({});
  }

  res.render("listing/index", { allisting: allListing });
};


module.exports.renderNewForm = (req, res) => {
    res.render("listing/new");
};

module.exports.showListing = async (req, res) => {
  const { id } = req.params;
  const foundListing = await listing.findById(id).populate("reviews").populate("owner");

  if (!foundListing) {
  return res.status(400).send("Listing not found");
}

  res.render("listing/show", { listing: foundListing });
};

module.exports.createListing = async (req, res) => {
  const newListing = new listing(req.body.listing);

  if (req.file) {
    // Save only the relative path (not full system path)
    newListing.image = {
      url: `/uploads/${req.file.filename}`, // 👈 this is the key line
      filename: req.file.filename,
    };
  }

  await newListing.save();
  req.flash("success", "Listing created successfully!");
  res.redirect(`/listings`);
};

module.exports.editForm = async (req, res) => {
  const { id } = req.params;
  const foundListing = await listing.findById(id);
  res.render("listing/edit", { listing: foundListing });
};

module.exports.updateListings = async (req, res) => {
  const { id } = req.params;
  const foundListing = await listing.findById(id);

  if (!foundListing) {
    return res.status(404).send("Listing not found");
  }

  const { title, location, country, price } = req.body.listing;
  foundListing.title = title;
  foundListing.location = location;
  foundListing.country = country;
  foundListing.price = price;

  if (req.file) {
    foundListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  await foundListing.save();
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListings = async (req, res) => {
  const { id } = req.params;

  try {
    await listing.findByIdAndDelete(id);
    res.redirect("/listings"); // ✅ FIXED
  } catch (err) {
    console.log(err);
    res.status(400).send("Invalid ID or Deletion Failed");
  }
};