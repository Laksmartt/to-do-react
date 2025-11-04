const TaskItem = ({todo, backgroundColor ,fontWeight }) =>{
    return(
        <div >
            <div style={{
                    backgroundColor : backgroundColor,
                    fontWeight : fontWeight
                }}
                key={todo.id} className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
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