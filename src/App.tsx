import "./App.css";
import Header from "./components/Header.tsx";
import svgImg from "./assets/react.svg";
import CourseGoals from "./components/CourseGoals.tsx";
import { useState } from "react";
import NewGoal from "./components/NewGoal.tsx";

function App() {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "Learn TS",
      description: "Learn TS from the ground up",
    },
    {
      id: 2,
      title: "Practice TS",
      description: "Practice TS from the ground up",
    },
  ]);

  function handleDeleteGoal(id: number) {
    setGoals((prevGoals) => prevGoals.filter(g => g.id !== id))
  }

  function handleAddGoal(text: string, summary: string){
    setGoals(prevGoals => prevGoals.concat({id: Math.random(), title: text, description: summary}))
  }

  return (
    <main>
      <Header image={{ src: svgImg, alt: "A svg react img" }}>
        <h1>Your Course Goals</h1>
      </Header>
      <CourseGoals goals={goals} onDelete={handleDeleteGoal} />
      <NewGoal onAdd={handleAddGoal} />
    </main>
  );
}

export default App;
