const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type:String,
        required: true
    },
    description: String,
    price: Number,
    imageUrl: {
    type:String,
    default:"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    set: v => v === ""? "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D": v},
    // createdAt: { type: Date, default: Date.now }
    category: {
    type: String,
    enum: ["men", "women", "kids", "electronics","others"],
    required: true
    },
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
