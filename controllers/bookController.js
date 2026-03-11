
const stripe = require('stripe')(process.env.paymentKey);
const books = require('../models/bookModel')

exports.addBook=async(req,res)=>{
    console.log("Inside add Book");
    console.log(req.body);
    //Object destructuring
    const { title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category} =req.body
    //Image file to filename
    console.log(req.files);//image file [{...},{},{}]
    const UploadedImages = []
    req.files.map(item=>UploadedImages.push(item.filename))
    console.log(UploadedImages) // [img,img,img]
    //get user mail from JWT verification
    const userMail = req.payload
    console.log(userMail);

   try{
     const existingBook = await books.findOne({title,userMail})
     if(existingBook){
        res.status(402).json("Book already exist...")
     }
     else{
        const newBook = new books({
          title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category,UploadedImages,userMail  
        })
        await newBook.save()
        res.status(200).json("Book added successfully...")
     }
   }
   catch(err){
        res.status(500).json("Err"+err)
   }
    
    // res.send("Request Received...")   
}


exports.getBooks=async(req,res)=>{
  console.log(req.query);//{ search: 'luminar' }
  console.log(req.query.search);
  const searchKey = req.query.search || ""
  
  try{
    const query={
      title:{
        $regex:searchKey,
        $options:'i'
      }
    }

    const allBooks = await books.find(query)
    res.status(200).json(allBooks)
  }
  catch(err){
    res.status(500).json("Err"+err)
  }
}

exports.getHomeBooks=async(req,res)=>{
  try{
    const allBooks = await books.find().sort({_id:-1}).limit(4)
    res.status(200).json(allBooks)
  }
  catch(err){
    res.status(500).json("Err"+err)
  }
}

exports.viewBook=async(req,res)=>{
 const {id} =req.params
 console.log(id);
 
 try{
    const Book = await books.findOne({_id:id})
    res.status(200).json(Book)
 }
 catch(err){
    res.status(500).json("Err"+err)
 }
}


exports.buyBook=async(req,res)=>{
    console.log("Inside Payment");
    const {bookDetails}=req.body
    const email = req.payload
    try{
      const existingBook = await books.findByIdAndUpdate(bookDetails._id,{
    title: bookDetails.title,
    author: bookDetails.author,
    noofpages: bookDetails.noofpages,
    imageUrl: bookDetails.imageUrl,
    price: bookDetails.price,
    dprice: bookDetails.dprice,
    abstract: bookDetails.abstract,
    publisher: bookDetails.publisher,
    language: bookDetails.language,
    isbn: bookDetails.isbn,
    category: bookDetails.category,
    UploadedImages:bookDetails.UploadedImages,
    status: "sold",
    userMail:bookDetails.userMail,
    brought:email
      },
    {new:true}
  )
  const line_items = [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: bookDetails.title,
            description: `${bookDetails.author} | ${bookDetails.publisher}`,
            images: [bookDetails.imageUrl],
            metadata: {
              title: bookDetails.title,
              author: bookDetails.author,
              noofpages: bookDetails.noofpages,
              imageUrl: bookDetails.imageUrl,
              price: bookDetails.price,
              dprice: bookDetails.dprice,
              abstract: bookDetails.abstract,
              publisher: bookDetails.publisher,
              language: bookDetails.language,
              isbn: bookDetails.isbn,
              category: bookDetails.category,
              UploadedImages: bookDetails.UploadedImages,
              status: "sold",
              userMail: bookDetails.userMail,
              brought: email,
            },
          },
          unit_amount: Math.round(Number(bookDetails.dprice) * 100),
        },
        quantity: 1,
      },
    ];
  const session = await stripe.checkout.sessions.create({
  payment_method_types:['card'],
  success_url: 'https://bookstore-july.netlify.app/payment-success',
  cancel_url:'https://bookstore-july.netlify.app/payment-error',
  line_items,
  mode: 'payment',
});
      res.status(200).json({message:"success",session,sessionID:session.id})
    }catch(err){
      res.status(500).json("payment Err"+err)
    }
    
}