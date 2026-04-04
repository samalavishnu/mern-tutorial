import fs from "fs"
fs.writeFile("Students.txt","Honda",(err)=>{
    if(err) console.log(err)
    console.log("File created sucessfully")
});

fs.readFile("Student.txt","utf-8",(err,data)=>{
    if(err) console.log(err)
    console.log("File Deleted..")
    


})