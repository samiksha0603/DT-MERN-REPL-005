const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


router.post("/signup", async (req, res) => {
    let { name, email, password, role } = req.body;
    password = await bcrypt.hash(password, 10);
    await User.create({ name, email, password, role });
    res.send("User Registered");
});


router.post("/login", async (req, res) => {
    let { email, password } = req.body;
    let user = await User.findOne({ email });
    if (!user) return res.send("No User");

    let ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.send("Wrong Password");

    let token = jwt.sign({ id: user._id, role: user.role }, "secret");
    res.json({ token, role: user.role });
});

module.exports = router;
