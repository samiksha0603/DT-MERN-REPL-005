const router = require("express").Router();
const Property = require("../models/Property");


router.post("/approve/:id", async (req, res) => {
    await Property.findByIdAndUpdate(req.params.id, { status: "Approved" });
    res.send("Approved");
});


router.delete("/delete/:id", async (req, res) => {
    await Property.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});


module.exports = router;
