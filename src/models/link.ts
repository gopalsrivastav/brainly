import mongoose from 'mongoose';
import User from './user.js'
const Schema = mongoose.Schema;

const linkSchema = new Schema({
    hash: {type: String, required: true},
    userId: {type: Schema.Types.ObjectId, ref: User, required: true}
})

const Link = mongoose.model('Link', linkSchema);
export default Link;