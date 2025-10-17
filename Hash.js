const bcrypt = require("bcrypt");
const pass = "Khushi123";

const s = 10;

bcrypt.hash(pass, s, (err, hash) => {
    if (err) {
        console.error("Error hashing password:", err);

    }
    else {
        console.log(hash);
    }

})