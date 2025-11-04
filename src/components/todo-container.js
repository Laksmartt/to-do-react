import TaskItem from "./TaskItem";
const TodoContainer = ({todoList1, isBH}) => {
 
 return (
    <div>
        {
            isBH ? (<h1 className="badHabit">Bad habit detected</h1>) : 
            ( 
                todoList1.map((todo) => (
                    <TaskItem key={todo.id} backgroundColor="yellow"
                        fontWeight="bold"
                         todo={todo} />
                ))
            )   
        }
    </div>
 )
}

export default TodoContainer ;
