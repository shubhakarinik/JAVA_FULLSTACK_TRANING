const fs = require('fs');
const path = require('path');
const os = require("os");
 
//CREATE A TEXT FILE
fs.writeFileSync("Sample.txt","Hello from Node.js core model!")

//READ  A FILE
const data = fs.readFileSync("Sample.txt", "utf-8");
console.log("File Content:",data);

//PATH EG
console.log("File Extension:",path.extname(__filename));

// OS
console.log("CPu Count:",os.cpus().length);