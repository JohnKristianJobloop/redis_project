import styles from './Header.module.css'
 
interface Props {
  pendingCount:   number | null
  completedCount: number | null
}
 
export default function Header({ pendingCount, completedCount }: Props) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>// tasks</h1>
      <div className={styles.stats}>
        <Stat label="pending" value={pendingCount}   />
        <Stat label="done"    value={completedCount} />
      </div>
    </header>
  )
}
 
interface StatProps {
  label: string
  value: number | null
}
 
function Stat({ label, value }: StatProps) {
  return (
    <div className={styles.stat}>
      {label} <span className={styles.statValue}>{value ?? '—'}</span>
    </div>
  )
}