import Task from "../models/taskModel.js";

const createTask = async (req, res) => {
    try {
        const {id} = req.user;
        const {title, description , status = "pending"} = req.body;
        if(!title || !description || !status){
            return res.status(400).json({
                success:false,
                message:"All feilds are required"
            })
        }

        const task = await Task.create({
            id, title, description, userId:id
        });

        return res.status(200).json({
            succcess:true,
            message:"Task successfully created"
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getAllTask = async (req, res) => {
    try {
        const {role,id} = req.user;

        let tasks;

        if(role == "admin") {
             tasks = await Task.find({});
        }else{
             tasks = await Task.find({userId:id});
        }
 

        return res.status(200).json({
            success:true,
            message:"successfully get all tasks",
            data:{tasks}
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getTaskRelatedToUser = async (req, res) => {
    try {
        const {id} = req.user;
        if(!id){
            return res.status(400).json({
                success:false,
                message:"something went wrong"
            })
        }

        const tasks = await Task.find({userId:id});

        return  res.status(200).json({
            success:true,
            message:"successfully user related task",
            data:{tasks}
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const updateTask = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({
                success:false,
                message:"something went wrong"
            })
        }

       const task = await Task.findByIdAndUpdate(id, {...req.body});

       return res.status(200).json({
        success:false,
        message:"successfully task updated"
       })
    } catch (error) {
       return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}

const deleteTask = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({
                success:false,
                message:"something went wrong"
            })
        }

        const task = await Task.findByIdAndDelete(id);
        return res.status(200).json({
            success:false,
            message:"task successfully deleted"
        })
    } catch (error) {
       return res.status(500).json({
        success:false,
        message:error.message
       }) 
    }
}

export {
    createTask,
    updateTask,
    deleteTask,
    getAllTask,
    getTaskRelatedToUser
}
