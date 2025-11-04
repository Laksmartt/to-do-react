import TaskItem from "./TaskItem";
const TodoContainer = ({todoList1, isBH}) => {
 const handleItemClick = (id) =>{
    console.log("item clicked == "+ id)
 }
 return (
    <div>
        {
            isBH ? (<h1 className="badHabit">Bad habit detected</h1>) : 
            ( 
                todoList1.map((todo) => (
                    <TaskItem backgroundColor="yellow"
                        fontWeight="bold"
                        onClick={() => handleItemClick(todo.id)} todo={todo} />
                ))
            )   
        }
    </div>
 )
}

export default TodoContainer ;
