const express = require("express")
const router = express.Router()
const Book = require("../models/BookSchema")
const User = require("../models/UserSchema")
const Visit = require("../models/VisitSchema")
const multer  = require('multer')
const {cookieAuth} = require("../auth/middleware")




const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './images')
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.fieldname
     cb(null, filename)
  }
})

const upload = multer({ storage: storage })
router.post("/createBook", cookieAuth, upload.single('coverImage'), async(req,res)=>{
    try {
        const {title,author,description,price,stock,isFeautred,category,discountPercent ,isOnSale } = req.body

    if(!title || !author || !description || !price || !stock){
         return res.status(400).json({ error: 'All fields are required' });
    }

    const newBook = new Book({
      title,
      author,
      description,
      price,
      stock,
      isFeautred,
      isOnSale,
      discountPercent,
      category,
      coverImage: req.file?.filename ,
    })

    await newBook.save()
   res.status(201).json({ message: "Book created successfully", book: newBook });
    } catch (error) {
     res.status(500).json({ error: error.message });
    }
    



})


router.get("/getBooks", cookieAuth, async  (req,res)=> {

    try {

       if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied. Admin only.' });
        }
      const books = await Book.find().populate("category","name")

      return res.json(books)

    } catch (error) {

     res.status(500).json({ error: error.message })
  
    }
})

// Get admin stats (users count, books count, visits count)
router.get("/stats", cookieAuth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    
    const userCount = await User.countDocuments();
    const bookCount = await Book.countDocuments();
    const visitDoc = await Visit.findOne({ key: "site_visits" });
    const visitCount = visitDoc ? visitDoc.count : 0;

    res.json({ userCount, bookCount, visitCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users for admin dashboard
router.get("/users", cookieAuth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req,res)=> {

    try {
    const book = await Book.findById(req.params.id).populate("category","name")
    if(!book){
    return res.status(404).json({message:"Book Is Not Found"})


    }

      return res.json(book)
    } catch (error) {
     res.status(500).json({ error: error.message })
    }
   

})


router.put("/updateBook/:id" , async (req,res)=>{
    try {
        const book = await  Book.findByIdAndUpdate(req.params.id,
       req.body ,
      { new: true }  
        ).populate("category","name")


     if (!book) {
      return res.status(404).json({ message: "Book not found" })
    }   
      res.json({ message: "Book updated successfully", book })
        
        
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
})


router.delete("/deleteBook/:id", async (req,res)=> {

    try {
        
         const book = await Book.findByIdAndDelete(req.params.id)

      if (!book) {
      return res.status(404).json({ message: "Book not found" })
    } 

    res.json({ message: "Book deleted successfully" })
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
   

})

// Track site visit
router.post("/track-visit", async (req, res) => {
  try {
    const visit = await Visit.findOneAndUpdate(
      { key: "site_visits" },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );
    res.json({ success: true, count: visit.count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
