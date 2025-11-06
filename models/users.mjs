import mongoose, { Types } from "mongoose";

const { Schema } = mongoose;

const schemaUsers = new Schema({
    name: {type : String, required: true, trim : true, maxlength: 50 },
    birth : {type: Date, default: Date.now },
    gender: {type: Boolean, default: true},
    clas: {type: Number, default: 1},
    address: {type: String, default: "indonesia"}
}, { timestamps: true })

const Users = mongoose.model("Users", schemaUsers)
export default Users