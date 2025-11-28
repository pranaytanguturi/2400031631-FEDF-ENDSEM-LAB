import React from "react";
import StudentList from "./components/StudentList";
import "./index.css";

export default function App() {
  // Example: in real app you might fetch this from an API
  const students = [
    { roll: "101", name: "Rahul Kumar" },
    { roll: "102", name: "Sita Devi" },
    { roll: "103", name: "Aman Verma" },
    { roll: "104", name: "Priya Sharma" },
    { roll: "105", name: "Rohan Singh" },
    // ... add more or load dynamically
  ];

  return (
    <main className="app">
      <h1>Student Portal</h1>
      <StudentList students={students} />
    </main>
  );
}
