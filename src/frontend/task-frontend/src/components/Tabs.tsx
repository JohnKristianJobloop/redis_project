
import type { Filter } from '../types/types'
import styles from './Tabs.module.css'
 
interface Props {
  filters:  Filter[]
  active:   Filter
  onChange: (f: Filter) => void
}
 
export default function Tabs({ filters, active, onChange }: Props) {
  return (
    <nav className={styles.tabs}>
      {filters.map(f => (
        <button
          key={f}
          className={`${styles.tab} ${active === f ? styles.active : ''}`}
          onClick={() => onChange(f)}
        >
          {f}
        </button>
      ))}
    </nav>
  )
}