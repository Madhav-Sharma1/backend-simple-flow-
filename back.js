const express=require('express');
const app=express();
const path=require('path');
app.use(express.json());
app.use(express.urlencoded({extends:true}));
app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,'public')))
app.get("/",function(req,res,next){
    res.render("index");
})
app.get("/profile/:username",function(req,res){
    res.send(`wlecome ${req.params.username}`);
})
app.get("/profile/:username/:age",function(req,res){
    res.send(req.params);
})
app.listen(8000,function(){
    console.log("its running");
});
