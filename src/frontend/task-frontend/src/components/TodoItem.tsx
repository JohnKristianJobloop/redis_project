
import type { TodoItem } from '../types/types'
import styles from './TodoItem.module.css'
 
interface Props {
  todo:       TodoItem
  completing: boolean
  onComplete: (id: string) => Promise<void>
}
 
export default function TodoItemCard({ todo, completing, onComplete }: Props) {
  const done = todo.completedAt !== null
 
  return (
    <li className={`${styles.item} ${done ? styles.completed : ''}`}>
      <div className={styles.content}>
        <p className={styles.name}>{todo.name}</p>
        {todo.description && (
          <p className={styles.desc}>{todo.description}</p>
        )}
        <p className={styles.id}>{todo.id}</p>
      </div>
 
      <div className={styles.actions}>
        <span className={`${styles.badge} ${done ? styles.badgeDone : styles.badgePending}`}>
          {done ? 'done' : 'open'}
        </span>
 
        {!done && (
          <button
            className={styles.completeBtn}
            onClick={() => onComplete(todo.id)}
            disabled={completing}
          >
            {completing ? '...' : 'complete'}
          </button>
        )}
      </div>
    </li>
  )
}