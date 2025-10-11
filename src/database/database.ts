import mongoose, { Schema } from 'mongoose'

mongoose.connect("your mongo link")

// Define schema
// Define model

const messageSchema = new Schema({
    userId: String,
    content: String,
    timestamp: String
})

const userSchema = new Schema({
    username: String,
    password: String,
    userId: String,
    contentElaborate: [{
        content: String,
        timestamp: String
    }]
})

const Message = mongoose.model("message", messageSchema, "message");
const User = mongoose.model("user", userSchema, "user");


export {Message, User}