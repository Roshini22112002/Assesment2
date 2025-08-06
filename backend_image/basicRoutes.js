const express=require('express')
const router=express.Router()

router.use(express.json())
router.use(express.json({extended:true}))

let data=[{id:1,image_name:"Birds image",image_url:"http://birds.com",image_deatails:"This  image is awsome image"},
    {id:2,image_name:"veg image",image_url:"http://veg.com",image_deatails:"This  image is an beutifull image"},
    {id:3,image_name:"Fruits image",image_url:"http://fruites.com",image_deatails:"This is an special fruit image"}
]

router.get('/',(req,res)=>{
    res.json(data)
})
router.get('/:id',(req,res)=>{
    const imgId=parseInt(req.params.id)
    const image=data.find(i=>i.id==imgId)
    res.json(image)
})
router.post('/',(req,res)=>{
    const newImg=data.length?data[data.length-1].id+1:1;
    const Image=({id:newImg,...req.body})
    data.push(Image)
    res.json(Image)
})
router.put('/:id',(req,res)=>{
    const imgId=parseInt(req.params.id)
    const image=data.findIndex(i=>i.id==imgId)
    data[image]=({id:imgId,...req.body})
    res.json(data)
})
router.delete('/:id',(req,res)=>{
    const imgId=parseInt(req.params.id)
    const image=data.find(i=>i.id==imgId)
    const deleteImage=data.filter(i=>i.id!==imgId)
    res.json(deleteImage)
})

module.exports=router;