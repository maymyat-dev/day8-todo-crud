import type { Todo } from "../types/todo"

type TodoItem = {
    todo: Todo
}

function TodoItem({todo} : TodoItem ) {
  return (
      <p>{todo.text}</p>
  )
}

export default TodoItem