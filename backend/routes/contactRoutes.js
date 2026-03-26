const router = require("express").Router();
const Contact = require("../models/Contact");

router.get("/", async(req,res)=>{
    const contacts = await Contact.find();
    res.json(contacts);
});

router.post("/", async(req,res)=>{
    const newContact = new Contact(req.body);
    const saved = await newContact.save();
    res.json(saved);
});

router.delete("/:id", async(req,res)=>{
    await Contact.findByIdAndDelete(req.params.id);
    res.json({msg:"Deleted"});
});
router.put("/:id", async (req,res)=>{

try{

const updated = await Contact.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(updated);

}catch(err){

res.status(500).json({error:err.message});

}

});

module.exports = router;