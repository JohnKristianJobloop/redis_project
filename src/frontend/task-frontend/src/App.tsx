import { useState, useEffect, useCallback } from 'react'
import { todoApi } from './api/api'
import type { TodoItem, Filter } from './types/types'
import Header   from './components/Header'
import Tabs     from './components/Tabs'
import AddForm  from './components/AddForm'
import TodoList from './components/TodoList'
import styles   from './App.module.css'
 
const FILTERS: Filter[] = ['all', 'pending', 'complete']
 
export default function App() {
  const [todos,      setTodos]      = useState<TodoItem[]>([])
  const [filter,     setFilter]     = useState<Filter>('all')
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState<string | null>(null)
  const [completing, setCompleting] = useState<string | null>(null)
 
  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const fetcher = {
        all:      todoApi.getAll,
        complete: todoApi.getComplete,
        pending:  todoApi.getPending,
      } satisfies Record<Filter, () => Promise<TodoItem[]>>
      setTodos(await fetcher[filter]())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [filter])
 
  useEffect(() => { load() }, [load])
 
  const handleAdd = async (name: string, description: string): Promise<void> => {
    await todoApi.add(name, description)
    if (filter !== 'complete') load()
  }
 
  const handleComplete = async (id: string): Promise<void> => {
    setCompleting(id)
    try {
      await todoApi.complete(id)
      load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
    } finally {
      setCompleting(null)
    }
  }
 
  const pendingCount   = todos.filter(t => !t.completedAt).length
  const completedCount = todos.filter(t =>  t.completedAt).length
 
  return (
    <div className={styles.layout}>
      <Header
        pendingCount  ={filter === 'all' ? pendingCount   : filter === 'pending'  ? todos.length : null}
        completedCount={filter === 'all' ? completedCount : filter === 'complete' ? todos.length : null}
      />
 
      <Tabs filters={FILTERS} active={filter} onChange={setFilter} />
 
      {filter !== 'complete' && (
        <AddForm onAdd={handleAdd} />
      )}
 
      {error && <p className={styles.error}>error: {error}</p>}
 
      <TodoList
        todos={todos}
        loading={loading}
        filter={filter}
        completing={completing}
        onComplete={handleComplete}
      />
    </div>
  )
}
 