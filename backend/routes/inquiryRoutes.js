const router = require("express").Router();
const Inquiry = require("../models/Inquiry");


router.post("/send", async (req, res) => {
    await Inquiry.create(req.body);
    res.send("Inquiry Sent");
});

router.post("/reply/:id", async (req, res) => {
    await Inquiry.findByIdAndUpdate(req.params.id, { reply: req.body.reply });
    res.send("Replied");
});

module.exports = router;
