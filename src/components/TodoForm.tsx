import { useState } from "react";

type TodoFormProps = {
    addTodo: (task: string) => void
}

function TodoForm({addTodo} : TodoFormProps) {
    const [task, setTask] = useState('')
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!task.trim()) return
            addTodo(task)
        setTask('')
    }
  return (
      <form onSubmit={handleSubmit}>
          <input value={task} onChange={(e)=>setTask(e.target.value)} id='task' type='text' className='border border-gray-600 focus:border-green-400 py-2 px-2 mr-2 rounded-sm' placeholder='Add a task'/> <button className="shadow bg-purple-500 hover:bg-purple-400 focus:shadow-outline focus:outline-none text-white font-bold py-2 px-4 rounded"> Add </button>
    </form>
  )
}

export default TodoForm