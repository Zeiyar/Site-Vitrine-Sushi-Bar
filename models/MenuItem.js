import mongoose from "mongoose";

const sushiMenu = new mongoose.Schema({
    category: {type:String, required: true},
    name: { type: String, required: true },
    fish: { type: String },
    price: { type: Number, required: true },
    description: { type: String },
    content: [{ type: String }],
    image: {type: String},
});

export const MenuItem = mongoose.models.MenuItem || mongoose.model("MenuItem",sushiMenu);