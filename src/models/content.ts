import mongoose from 'mongoose';
import Tag from './tag.js';
import User from './user.js';
const Schema = mongoose.Schema;


const contentType = ['image', 'audio', 'article', 'video'];
const contentSchema = new Schema({
    link: {type: String, required: true},
    type: {type: String, enum: contentType, required: true},
    title: {type: String, required: true},
    tags: [{type: Schema.Types.ObjectId, ref: Tag}],
    userId: {type: Schema.Types.ObjectId, ref: User, required: true}

})

const Content = mongoose.model('Content', contentSchema)
export default Content;
