const express = require("express");
const router = express.Router();
const Store = require("../models/Store");
const multer = require("multer");

const storage = multer.diskStorage({

destination:function(req,file,cb){
cb(null,"uploads/")
},

filename:function(req,file,cb){
cb(null,Date.now()+"-"+file.originalname)
}

});

const upload = multer({storage:storage});

router.post("/", upload.single("image"), async(req,res)=>{

try{

const store = new Store({

name:req.body.name,
location:req.body.location,
description:req.body.description,
image:req.file ? req.file.filename : ""

});

await store.save();

res.json(store);

}catch(err){

res.status(500).json(err);

}

});

router.get("/", async(req,res)=>{

const stores = await Store.find();

res.json(stores);

});

module.exports = router;