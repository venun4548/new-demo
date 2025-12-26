const express=require("express");
const mongoose=require("mongoose");
const User=require("./src/models/user");
const app=express();
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("created successfully");
});
app.post("/user",async(req,res)=>{
    const data=req.body;
    const user=await User.create(data);
    res.json(user)
});
app.put("/user/:id",(req,res)=>{
    res.send("Updated successfully");
});
app.delete("/user",(req,res)=>{
    res.send("Deleted successfully");
});
app.listen(5000,()=>{
    mongoose.connect("mongodb://localhost:27017/venu").then(console.log("MOngoDB connected")).catch(err=>console.log(err));
    console.log("server created at 5000");
});