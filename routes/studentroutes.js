const express = require('express');
const router = express.Router();

const students = [
  { id: 1, name: "Arun", department: "CSE", age: 20 },
  { id: 2, name: "Priya", department: "ECE", age: 21 },
  { id: 3, name: "Rahul", department: "IT", age: 22 }
];

router.get('/students', (req, res) => {
  res.json(students);
});
// UPDATE a student by ID
router.put('/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id); // get id from URL
  const { name, department, age } = req.body; // get updated data

  // Find student
  const student = students.find(s => s.id === studentId);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  // Update values
  if (name) student.name = name;
  if (department) student.department = department;
  if (age) student.age = age;

  res.json({ message: 'Student updated successfully', student });
});

module.exports = router;