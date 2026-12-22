import express from "express";
import type { Request, Response } from "express";


// Create Express application
const app = express();


const PORT = 3000;


// Middleware to read JSON request body
app.use(express.json());


// Student interface
interface Student {
  id: number;
  name: string;
  course: string;
  email: string;
}


// Sample student data
let students: Student[] = [
  {
    id: 1,
    name: "Priya",
    course: "Angular",
    email: "priya@gmail.com",
  },
  {
    id: 2,
    name: "Rahul",
    course: "Node.js",
    email: "rahul@gmail.com",
  },
];


// GET - Get all students
//http://localhost:3000/api/students
app.get("/api/students", (req: Request, res: Response) => {
  res.status(200).json(students);
});


//http://localhost:4200/driver/101
//localhost:3000/api/student/1
///api/students/ - route path
// :id is the route param
// GET - Get student by ID
//localhost:3000/api/students/2
http: app.get("/api/students/:id", (req: Request, res: Response) => {
  const sid = Number(req.params.id);


  const student = students.find((s) => s.id === sid);
  //200- ok , 404 - not foud , 500+ server based issue
  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }


  res.json(student);
});


// // POST - Add a new student
// app.post("/api/students", (req: Request, res: Response) => {
//   const newStudent: Student = {
//     id: students.length + 1,
//     name: req.body.name,
//     course: req.body.course,
//     email: req.body.email,
//   };


//   students.push(newStudent);


//   res.status(201).json({
//     message: "Student added successfully",
//     student: newStudent,
//   });
// });


// // PUT - Update student
// app.put("/api/students/:id", (req: Request, res: Response) => {
//   const id = Number(req.params.id);


//   const student = students.find((s) => s.id === id);


//   if (!student) {
//     return res.status(404).json({
//       message: "Student not found",
//     });
//   }


//   student.name = req.body.name;
//   student.course = req.body.course;
//   student.email = req.body.email;


//   res.json({
//     message: "Student updated successfully",
//     student,
//   });
// });


// // DELETE - Delete student
// app.delete("/api/students/:id", (req: Request, res: Response) => {
//   const id = Number(req.params.id);


//   const index = students.findIndex((s) => s.id === id);


//   if (index === -1) {
//     return res.status(404).json({
//       message: "Student not found",
//     });
//   }


//   students.splice(index, 1);


//   res.json({
//     message: "Student deleted successfully",
//   });
// });


// Default route
app.get("/", (req: Request, res: Response) => {
  res.send("Node.js + TypeScript + Express Server Running");
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


