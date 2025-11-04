import { useState } from "react";

const AddTask = ({todoList1, setToDoList, badHabits, setIsBH, isBH}) => {
    const [task, setTask] = useState("")
    const isBadHabit = () =>{
        const BH = badHabits.some(badHabit =>
            badHabit.toLowerCase().includes(task.toLowerCase()))
       return BH;
    }
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(task === ""){
            return;
        }
        const aBH = isBadHabit()
        setIsBH(aBH)
        if(aBH){
            setTask("")
            return
        }

        const newObject = {
            id : todoList1.length+1,
            task : task,
            isCompleted : false
        }
        console.log(newObject)
        setToDoList([...todoList1, newObject]);
        setTask("")
    }
    return (
        (
            <div>
                <form onSubmit={handleSubmit}>
                    <input
                        value={task}
                        type="text"
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="Enter task"
                        required
                    />
                    <button> Add Task </button>
                </form>
            </div>
        )
    )
}

export default AddTask;