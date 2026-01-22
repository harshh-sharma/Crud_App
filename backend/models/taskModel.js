import mongoose, { mongo, Schema } from "mongoose";

const taskSchema = new Schema({
    title:{
        type:String,
        required:[true, "Task title is required"]
    },
    description:{
        type:String,
        required:[true, "Task title is required"]
    },
    status:{
        type:String,
        enum:["pending","completed"],
        default:"pending"
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},{
    timestamps:true
})

const Task = mongoose.model("Task",taskSchema);
export default Task;