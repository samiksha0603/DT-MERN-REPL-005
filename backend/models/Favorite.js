const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema({
    propertyId: String,
    userId: String,
   
});

module.exports = mongoose.model("Favorite", favoriteSchema);