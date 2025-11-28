const mongoose = require('mongoose');
const { Schema } = mongoose;

const WishlistItemSchema = new Schema({
	avatar: { type: String, required: true },
	title: { type: String, required: true },
	description: { type: String },
	link: { type: String },
	taken: { type: Boolean, default: false },
	takenBy: { type: String },
	createdAt: { type: Number, default: Date.now },
});

module.exports = mongoose.model('WishlistItem', WishlistItemSchema);
