const express = require('express')
const { MongoClient } = require('mongodb')
const Mongoose = require('mongoose')

const app = express()

// mongoDB connect

Mongoose.connect('mongodb://localhost:27017/MyDatabaseUSer').then(() => {
    console.log('MongoDB Connected!');
    
})  

// let url = 'mongodb://localhost:27017/'
// let client = new MongoClient(url)


// Scema

const User = Mongoose.Schema({
  name: String,
  email : String,
  password : Number
})


const UserModel = Mongoose.model('USERS', User)
// async function start() {
//     await client.connect()
// app.get('/user', async (req,res) => {
//     const db = client.db("MyDatabaseUSer")
//     let user = db.collection("students")
//     const data = await user.find().toArray()
//     res.send(data)
// })


app.get('/user', async (req,res) => {

    const display =  await UserModel.find()
    res.send(display)
})

app.get (`/user/:id` ,async (req, res) => {
    const findId = await UserModel.findById(req.params.id)
    res.send(findId)
})

app.post('/user',async (req,res)  => {
     const CreateUser = await  UserModel.insertOne({name: "yadu", email: "ykp@gmail.com" ,password : 8592074004})
     res.status(200).json(CreateUser)
})

app.put('/user' , async (req,res) => {
    const UpdateUser = await UserModel.updateOne({name:"yadu"},{name:"Manu"})
    res.status(200).json(UpdateUser)
})

app.delete('/user' ,async (req, res) => {
   const DeleteUser =  await UserModel.deleteOne({name: "Manu"})
      if (!DeleteUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "Deleted successfully", data: DeleteUser });
})


app.listen(4000, () => {
    console.log("This Server Running @PORT : 4000 ");
    
})
    

// start()
