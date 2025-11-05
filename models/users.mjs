import mongoose, { Types } from "mongoose";

const { schema } = mongoose;

const schemaUsers = new schema({
    name: {type : String, required: true, trim : true, maxlength: 50 },
    birth : {type: Date, default: Date.now },
    gender: {type: Boolean, default: true},
    class: {type: Number, default: 1},
    addres: {type: String, default: "indonesia"}
}, { Timestamp: true })

const Users = mongoose.model("Users", schemaUsers)
export default Users