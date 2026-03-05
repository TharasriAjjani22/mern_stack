import express from "express"
const app=express();
app.set("view engine","ejs")
app.set("views","views")

app.listen(8080,()=> console.log("server Started"));
app.get("/login",(req,res) => {
    res.render("login");
})