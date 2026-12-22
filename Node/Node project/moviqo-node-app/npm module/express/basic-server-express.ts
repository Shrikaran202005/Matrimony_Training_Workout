let express=require("express");
let app=express();
app.get("/",(req:Request,res:any)=>{
    res.send("welcome to express server - my code is working")
})
app.post("/usingpost",(req:Request,res:any)=>{
    res.send("This msg is from post method");


})


app.listen(3000,()=>{console.log("express server is running")})
