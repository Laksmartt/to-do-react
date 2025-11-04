const TodoStatus = ({todoList1}) =>{
    return (
        <div >
          <h2>Summary</h2>
          <p>Total tasks: {todoList1.length}</p>
          <p>Completed: {todoList1.filter(todo => todo.isCompleted).length}</p>
          <p>Pending: {todoList1.filter(todo => !todo.isCompleted).length}</p>
        </div>
    )
}

export default TodoStatus;