
export interface TodoItem {
  id: string
  name: string
  description: string
  completedAt: string | null
}
 
export interface CompletedTodo extends TodoItem {
  completedAt: string
}
 
export interface PendingTodo extends TodoItem {
  completedAt: null
}
 
export type Filter = 'all' | 'pending' | 'complete'