
import type { TodoItem, CompletedTodo, PendingTodo } from '../types/types'
 
const BASE = '/api/todoitems'
 
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(BASE + path, options)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() as Promise<T>
}
 
export const todoApi = {
  getAll():                     Promise<TodoItem[]>      { return request('') },
  getComplete():                Promise<CompletedTodo[]> { return request('/complete') },
  getPending():                 Promise<PendingTodo[]>   { return request('/pending') },
  getById(id: string):          Promise<TodoItem>        { return request(`/${id}`) },
  add(name: string, description: string): Promise<TodoItem> {
    return request(`?${new URLSearchParams({ name, description })}`, { method: 'POST' })
  },
  complete(id: string):         Promise<CompletedTodo>   {
    return request(`/${id}/complete`, { method: 'POST' })
  },
}
 