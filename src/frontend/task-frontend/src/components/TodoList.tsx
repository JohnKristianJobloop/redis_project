import type { TodoItem, Filter } from '../types/types'
import TodoItemCard from './TodoItem'
import styles from './TodoList.module.css'
 
interface Props {
  todos:      TodoItem[]
  loading:    boolean
  filter:     Filter
  completing: string | null
  onComplete: (id: string) => Promise<void>
}
 
export default function TodoList({ todos, loading, filter, completing, onComplete }: Props) {
  if (loading) {
    return <p className={styles.loading}>loading...</p>
  }
 
  if (todos.length === 0) {
    return (
      <div className={styles.empty}>
        <p>no tasks{filter !== 'all' ? ` in "${filter}"` : ''}</p>
      </div>
    )
  }
 
  return (
    <ul className={styles.list}>
      {todos.map(todo => (
        <TodoItemCard
          key={todo.id}
          todo={todo}
          completing={completing === todo.id}
          onComplete={onComplete}
        />
      ))}
    </ul>
  )
}