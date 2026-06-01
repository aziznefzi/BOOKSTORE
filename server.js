const express = require("express")
const app = express()

const cors = require("cors")
const dotenv = require("dotenv").config()
const cookieParser = require("cookie-parser")

const connectDB = require("./config/db")
app.use(cookieParser());

connectDB();
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true, // Allow credentials
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));


app.use("/users" ,require("./routes/users"))
app.use("/books" ,require("./routes/books"))
app.use("/category" ,require("./routes/category"))
app.use("/admin" ,require("./routes/admin"))
app.use("/carts" ,require("./routes/carts"))

app.use("/images",express.static("images"))

const PORT  = process.env.PORT || 3000

app.listen(PORT,()=> {
    console.log(`server is running on port ${PORT}`)
})