import { useState } from 'react'
import styles from './AddForm.module.css'
 
interface Props {
  onAdd: (name: string, description: string) => Promise<void>
}
 
export default function AddForm({ onAdd }: Props) {
  const [name,    setName]    = useState('')
  const [desc,    setDesc]    = useState('')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState<string | null>(null)
 
  const canSubmit = name.trim().length > 0 && !loading
 
  const handleSubmit = async () => {
    if (!canSubmit) return
    setLoading(true)
    setError(null)
    try {
      await onAdd(name.trim(), desc.trim())
      setName('')
      setDesc('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }
 
  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit()
  }
 
  return (
    <div className={styles.wrapper}>
      <div className={styles.form}>
        <input
          className={styles.nameInput}
          placeholder="Task name"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={handleKey}
        />
        <input
          className={styles.descInput}
          placeholder="Description (optional)"
          value={desc}
          onChange={e => setDesc(e.target.value)}
          onKeyDown={handleKey}
        />
        <button
          className={styles.addBtn}
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          {loading ? '...' : '+ add'}
        </button>
      </div>
      {error && <p className={styles.error}>error: {error}</p>}
    </div>
  )
}