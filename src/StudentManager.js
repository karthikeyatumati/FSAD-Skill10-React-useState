import React, { useState } from 'react';
import './StudentManager.css';

// Task 2: Initial students array with 5 objects (id, name, course)
const initialStudents = [
  { id: 1, name: 'Ravi Kumar',    course: 'B.Tech CSE' },
  { id: 2, name: 'Priya Sharma',  course: 'B.Tech IT' },
  { id: 3, name: 'Anil Reddy',    course: 'B.Tech AI&DS' },
  { id: 4, name: 'Sneha Patel',   course: 'BCA' },
  { id: 5, name: 'Vikram Singh',  course: 'MCA' },
];

function StudentManager() {

  // Task 3a: useState for students array
  const [students, setStudents] = useState(initialStudents);

  // Task 3b: useState for newStudent object
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  // Task 4: Handle input changes - update newStudent object
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  // Task 5: Add Student button handler
  const handleAdd = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert('Please fill in all fields before adding a student.');
      return;
    }
    const isDuplicate = students.some(
      (s) => s.id === parseInt(newStudent.id)
    );
    if (isDuplicate) {
      alert('Student ID already exists. Please use a unique ID.');
      return;
    }
    // Add newStudent to array
    setStudents([
      ...students,
      { id: parseInt(newStudent.id), name: newStudent.name, course: newStudent.course },
    ]);
    // Clear input fields after adding
    setNewStudent({ id: '', name: '', course: '' });
  };

  // Task 7: Delete student from array by id
  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="container">

      {/* Header */}
      <div className="header">
        <h1>🎓 Online Academic Portal</h1>
        <p>Department of CSE, CS&amp;IT, AI&amp;DS — SKILL-10</p>
        <p className="subtitle">React State Management using useState</p>
      </div>

      {/* Task 4: Input Form */}
      <div className="form-card">
        <h2>Add New Student</h2>
        <div className="form-row">
          <div className="form-group">
            <label>Student ID</label>
            <input
              type="number"
              name="id"
              placeholder="Enter ID"
              value={newStudent.id}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Student Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={newStudent.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Course</label>
            <input
              type="text"
              name="course"
              placeholder="Enter course"
              value={newStudent.course}
              onChange={handleChange}
            />
          </div>
        </div>
        {/* Task 5: Add Button */}
        <button className="btn-add" onClick={handleAdd}>
          ➕ Add Student
        </button>
      </div>

      {/* Task 6 & 8: Student List */}
      <div className="list-card">
        <h2>
          Student List
          <span className="badge">{students.length}</span>
        </h2>

        {/* Task 8: Empty state message */}
        {students.length === 0 ? (
          <div className="empty-msg">No students available</div>
        ) : (
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  {/* Task 7: Delete Button */}
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(student.id)}
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}

export default StudentManager;
