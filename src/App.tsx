import React, { useContext, useState } from 'react'
import { ThemeContext } from './context/ThemeContext'
import type { Todo } from './types/todo'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const [todos, setTodos] = useState<Todo[]>([])
  const addTodo = (task: string) =>{
    const newTodo: Todo = {
      id: Date.now(),
      text: task,
      completed: false
    }
    setTodos(prev=> [...prev, newTodo])
  }

  return (
    <div>
      <button onClick={toggleTheme}>
        {theme}
      </button>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} />
    </div>
  )
}

export default App