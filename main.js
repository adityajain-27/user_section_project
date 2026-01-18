import express from "express";
import userModel from "./models/user.js"
const app = express();
let port  = 3000
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());


app.get("/",(req,res)=>{
    res.render("index.ejs")
})

app.get("/read",async (req,res)=>{
    let users = await userModel.find()
    res.render("read.ejs",{users})
})

app.post("/create",async (req,res)=>{
    let {name ,email,image}= req.body;
    let createdUser = await userModel.create({
        name,
        email,
        image
    })
    res.redirect("/read")
})

app.get("/edit/:id",async (req,res)=>{
    let users = await userModel.findOne({_id: req.params.id});
    res.render("edit.ejs",{users})
})

app.post("/update/:id",async (req,res)=>{
    let {image,name,email} = req.body
    let users = await userModel.findOneAndUpdate({_id: req.params.id},{image,name,email},{new:true});
    res.redirect("/read");
})

app.get("/delete/:id" ,async (req,res)=>{
    let users = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read")
})

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
    
})