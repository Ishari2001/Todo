const taskModel = require('../model/taskModel')

const Task = new taskModel()
exports.getTask = async (req,res)=>{

    const responce = await Task.getTask().then(result=>result).catch((err)=>console.log(err))
    res.json(responce);
    

}

exports.setTask = async(req,res)=>{

    const responce = await  Task.addTask(req.body).then((result)=>{
        console.log(result)
        res.send("Task Added Successfully")
    }).catch((err)=>{
        res.send("Error Occured")
    })

    return responce

}