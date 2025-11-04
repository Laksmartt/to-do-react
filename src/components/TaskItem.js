const TaskItem = ({todo, backgroundColor ,fontWeight }) =>{
    const handleItemClick = (id) =>{
        console.log("item clicked == "+ id)
    }
    return(
        <div >
            <div onClick={() => handleItemClick(todo.id)} 
                style={{
                    backgroundColor : backgroundColor,
                    fontWeight : fontWeight
                }}
                className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
                <span >#{todo.id}</span>
                <span >{todo.task}</span>  
                <span >
                    {todo.isCompleted ? 'Completed' : 'Pending'}
                </span>
            </div>  
        </div>
    )
}

export default TaskItem;