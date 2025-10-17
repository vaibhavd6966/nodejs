const bcrypt = require("bcrypt");

const pass="Khushi123";

const s=10;

const hashed="$2b$10$OI/6CucM1pfcUR8lL9c4u.3GNUpCRVBkiNUIOv8nm1z0Ts.4Tq3oC"
bcrypt.compare(pass, hashed, (err, res) =>{
    if(err){
        console.log(err)
    }
    else{
        console.log(res);
    }
} )