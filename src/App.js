import TodoContainer from './components/todo-container';
import TodoStatus from './components/todo-status';
import AddTask from './components/AddTask';

import './App.css';
import { useState } from 'react';

function App() {
  const [todoList1, setToDoList] = useState([]);
  const [isBH, setIsBH] = useState(false)
  const badHabits = [
    "playing games", "smoking" , "drinking", "play games"
  ]
  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo List</h1>
      </header>
      <main>
        <AddTask todoList1 = {todoList1} setToDoList = {setToDoList} badHabits = {badHabits} setIsBH = {setIsBH} isBH = {isBH}/>
        <TodoContainer todoList1 = {todoList1} isBH = {isBH} setIsBH = {setIsBH} className="todo-container"></TodoContainer>
        <TodoStatus  todoList1 = {todoList1} className="todo-stats"/>
      </main>
    </div>
  );
}

export default App;