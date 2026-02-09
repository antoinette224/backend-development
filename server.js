const express=require("express");
const app=express();
const PORT=3000;
app.get ("/",(req,res)=>{
res.send ("welcome to my first backend application");});
app.listen ( PORT, ()=>{
console.log ('server is running on http:/localhost:${PORT}');
});
