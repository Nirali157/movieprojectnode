const user=require("../userModel/usermodel")

const Register=async(req,res)=>{
    const data=await user.create(req.body)
    res.send(data)
}

const Delete=async(req,res)=>{
    const data=await user.findByIdAndDelete(req.params.id)
    res.send("deleted")
}

const Getall=async(req,res)=>{
    const data=await user.find({})
    res.send(data)
}

const Update=async(req,res)=>{
    const data=await user.findByIdAndUpdate(req.params.id,req.body)
    res.send(data)
}


module.exports={Register,Delete,Getall,Update}