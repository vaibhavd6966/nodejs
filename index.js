// // const http = require('http');

// // const server = http.createServer((req, res) => {
// //   res.writeHead(200, {'Content-Type': 'text/plain'});
// //   res.end('Hello, World from Node.js Server!');
// // });


// // server.listen(3000, () => {
// //   console.log('Server running at http://localhost:3000');
// // });



// const express=require("express");
// const fs=require("fs");
// const app=express();



// fs.readFile("index.txt",(err,data)=>{
//         console.log(data.toString());
// })

// app.get("/",(req,res)=>{
//   res.send("Welcome to the Home Page");
// })

// app.get("/about",(req,res)=>{
//   res.send("Welcome to the About Page");
// })


// app.get("/contact",(req,res)=>{
//   res.send("Welcome to the Contact Page");
// })  


// app.get("/services",(req,res)=>{
//   res.send("Welcome to the Services Page");
// })

// app.post("/submit",(req,res)=>{
//   res.send("Form submitted successfully");
// })



// app.listen(3000,()=>{
//   console.log("Server is running on port 3000");
// })














// const db = require("mysql2");

// const khushi = db.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "root123",
//   database: "khushi"
// });


// khushi.connect((err) => {
//   if (err) {
//     console.error("Error connecting to the database:", err);
//     return;
//   }
//   console.log("Connected to the database");




//   khushi.query("Insert into sample(id, name) values (?,?)", [3, "Hello"], (err, res) => {

//     console.log("Data inserted successfully");

//   })



//   khushi.query("Select * from sample", (err, res) => {
//     console.log("Data fetched successfully", res);
//   })

//   khushi.query("Update sample set name=? where id=?", ["Updated Name", 3], (err, res) => {
//     if (err) {
//       console.error("Error updating data:", err);
//     } else {
//       console.log("Data updated successfully", res);
//     }
//   });


//   khushi.query("Delete from sample where id=?", [3], (err, res) => {
//     if (err) {
//       console.error("Error deleting data:", err);
//     } else {
//       console.log("Data deleted successfully", res);
//     }
//   });
// });



const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const path = require("path");
const mysql2 = require("mysql2");
const router = express.Router();
const app = express();

const khushi = mysql2.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "khushi"
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect("mongodb://localhost:27017/cruddb",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)
.then(() => {
  console.log("Connected to MongoDB");
})
.catch((err) => {
  console.error("Error connecting to MongoDB:", err);
});


const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

const User = mongoose.model("User", userSchema);


const data=[{
  name:"Khushi",
  age:21,
  email:"khushi@example.com"
},
{
  name:"Amit",
  age:22,
  email:"amit@example.com"
},
{
  name:"Riya",
  age:20,
  email:"riya@example.com"
}]
// const abc = mysql2.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "root123",
//   database: "khushi"
// });


// function createUser() {
//   const user = new User(data);
//   user.save()
//     .then(() => {
//       console.log("User created successfully");
//     })
//     .catch((err) => {
//       console.error("Error creating user:", err);
//     });
// }
// createUser();


// function createUser() {
//   User.insertMany(data)
//     .then(() => {
//       console.log("Users created successfully");
//     })
//     .catch((err) => {
//       console.error("Error creating users:", err);
//     });
// }
// createUser();


app.get("/users", async(req, res) => {
  try{
const u = await User.find();
console.log(u);
res.json(u);
  }
  catch(err){
    console.error("Error fetching users:", err);
    res.status(500).send("Internal Server Error");
  }
})

const pass="Khushi123";

const s=10;

bcrypt.hash(pass, s, (err, hash) =>{
  console.log(hash);
})


app.post('/register', async (req, res) =>{
  const {username, password} = req.body;

  const hashedpass= await bcrypt.hash(password, 10);


  khushi.query("Insert into users(username, password) values (?,?)", [username, hashedpass], (err, result) =>{
    if(err){
      console.error("Error registering user:", err);
      res.status(500).send("Internal Server Error");
    }
    else{
      res.send("User registered successfully");
    }
  });

})

app.post('/login', async(req, res)=>{
  const {username, password} = req.body;

  khushi.query("Select password from users where username=?", [username], async(err, results) =>{
    if(err){
      console.error("Error logging in:", err);
      res.status(500).send("Internal Server Error");
    }
    else{
      if(results.length > 0){
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if(isMatch){
          res.send("Login successful");
        }
        else{
          res.status(401).send("Invalid credentials");
        }
      }
      else{
        res.status(404).send("User not found");
      }
    }
  });

})


app.post("/insert", (req, res) => {
    const { task, status, deadline } = req.body;
    const ins = new User({ task, status, deadline });
    ins.save()
        .then(() => {
            res.redirect("/read");
        })
        .catch((err) => {
            console.error("Error inserting data:", err);
            res.status(500).send("Internal Server Error");
        });
});


app.get("/read", (req, res) => {
    User.find()
        .then((users) => {
            res.render("show", { users });
        })
        .catch((err) => {
            console.error("Error reading data:", err);
            res.status(500).send("Internal Server Error");
        });
});


app.get("/edit/:id", async (req, res) => {
    const { id } = req.params;
    const user1 = await User.findById(id);
    res.render("edit", { user1 });
});

app.post("/update/:id", (req, res) => {
    const { id } = req.params;
    const { task, status, deadline } = req.body;
    User.findByIdAndUpdate(id, { task, status, deadline })
        .then(() => {
            res.redirect("/read");
        })
        .catch((err) => {
            console.error("Error updating data:", err);
            res.status(500).send("Internal Server Error");
        });
});



app.post("/delete/:id", (req, res) => {
    const { id } = req.params;
    User.findByIdAndDelete(id)
        .then(() => {
            res.redirect("/read");
        })
        .catch((err) => {
            console.error("Error deleting data:", err);
            res.status(500).send("Internal Server Error");
        });
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

