const router = require("express").Router();
const Property = require("../models/Property");
const Favorite = require("../models/Favorite");
const multer = require("multer");

const upload = multer({ dest: "uploads/" });


router.post("/add", upload.array("images"), async (req, res) => {
  try {
    const files = req.files.map(f => f.filename);

    const { title, price, location, type, bhk, seller } = req.body;

    const newProperty = new Property({
      title,
      price,
      location,
      type,
      bhk,
      images: files,
      seller
    });

    await newProperty.save();

    res.json({ message: "Property added successfully!" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error adding property" });
  }
});



router.get("/search", async (req, res) => {
    let q = {};
    if (req.query.location) q.location = req.query.location;
    if (req.query.type) q.type = req.query.type;
    if (req.query.bhk) q.bhk = req.query.bhk;

    let data = await Property.find(q);
    res.json(data);
});


router.post("/favorite", async (req, res) => {
    await Favorite.create(req.body);
    res.send("Added to Favorites");
});

router.get("/favorites/:uid", async (req, res) => {
    let fav = await Favorite.find({ userId: req.params.uid });
    let ids = fav.map(f => f.propertyId);
    let list = await Property.find({ _id: { $in: ids } });
    res.json(list);
});

module.exports = router;