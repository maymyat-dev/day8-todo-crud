import type { Todo } from "../types/todo"
import TodoItem from "./TodoItem"

type TodoListProps = {
    todos: Todo[]
}

function TodoList({todos} : TodoListProps) {
  return (
      <div>
          {
              todos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} />
              ))
          }
    </div>
  )
}

export default TodoList