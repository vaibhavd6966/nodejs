const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const path = require("path");
const mysql2 = require("mysql2");
const router = express.Router();
const app = express();



app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect("mongodb://localhost:27017/newproject",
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
    task: String,
    status: String,
    deadline: String
});

const User = mongoose.model("User", userSchema);


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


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
