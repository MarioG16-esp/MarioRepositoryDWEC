import { useState } from 'react'
import type { Todo } from '../../interfaces/Todo'

import TodoTemplate from '../templates/TodoTemplate'
import Header from '../organisms/Header'
import AddTodoForm from '../molecules/AddTodoForm'
import TodoList from '../organisms/TodoList'

const initialTodos: Todo[] = [
  { id: '1', text: 'Learn JSX', done: true },
  { id: '2', text: 'Practice props', done: false },
  { id: '3', text: 'Understand Atomic Design', done: false },
]

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos)

  const addTodo = (text: string) => {
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: crypto.randomUUID(), text, done: false },
    ])
  }

  const toggleTodo = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  // Dato derivado: se calcula, no se guarda en otro estado.
  const pending = todos.filter((todo) => !todo.done).length

  return (
    <TodoTemplate
      header={<Header pending={pending} />}
      form={<AddTodoForm onAdd={addTodo} />}
    >
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </TodoTemplate>
  )
}