const mongoose = require('mongoose');


const leadSchema = new mongoose.Schema({
name: String,
email: String,
phone: String,
status: {
type: String,
enum: ['new', 'follow-up', 'prospect', 'closed'],
default: 'new'
},
result: {
type: String,
enum: ['won', 'lost', null],
default: null
},
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });


module.exports = mongoose.model('Lead', leadSchema);