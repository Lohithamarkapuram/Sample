const express = require("express");
const app = express();
app.use(express.json());
let students = [];
app.get("/",(req,res)=>{
    res.send("API Working");
});
app.post("/students",(req,res)=>{
    const {name,email,marks} = req.body;
    const student = {
        id: students.length+1,
        name,
        email,
        marks
    };
    students.push(student);
    res.status(201).json(student);
});
app.get("/students",(req,res)=>{
    res.json(students);
});
app.get("/students/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    const student = students.find(
        s => s.id === id
    );
    if(!student){
        return res.status(404).json({message:"Student not found"});
    }
    res.json(student);
});
app.delete("/students/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    students = students.filter(
        s => s.id !== id
    );
    res.json({message:"Deleted"});
});
app.get("/students/topper",(req,res)=>{
    let topper = null;
    let ha = -1;
    for(let student of students){
        let total = 0;
        for(let mark of students.marks){
            total += mark;
        }
        const avg = total/student.marks.length;
        if(avg > ha){
            ha = avg;
            topper = student;
        }
    }
    res.json(topper);
})
app.listen(3000,()=>{
    console.log("Server running on port 3000");
});