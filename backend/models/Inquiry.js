const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema({
    propertyId: String,
    buyerId: String,
    message: String,
    reply:  String
});

module.exports = mongoose.model("Inquiry", inquirySchema);