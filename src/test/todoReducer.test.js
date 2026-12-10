import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SORT,
  MAX_LENGTH,
  isValidTodo,
  nextSort,
  sortTodos,
  todoReducer,
} from '../todoReducer.js'

const sample = [
  { id: 'a', text: 'Pirmais', done: false, priority: 'high', createdAt: 1 },
  { id: 'b', text: 'Otrais', done: true, priority: 'low', createdAt: 2 },
]

describe('todoReducer', () => {
  it('pievieno jaunu uzdevumu saraksta sākumā un apgriež atstarpes', () => {
    const next = todoReducer(sample, { type: 'add', text: '  Jauns  ', priority: 'low' })
    expect(next).toHaveLength(3)
    expect(next[0]).toMatchObject({ text: 'Jauns', done: false, priority: 'low' })
    expect(typeof next[0].id).toBe('string')
  })

  it('ignorē tukšu tekstu', () => {
    expect(todoReducer(sample, { type: 'add', text: '   ' })).toBe(sample)
  })

  it('nezināmu prioritāti aizstāj ar vidējo un saīsina pārāk garu tekstu', () => {
    const [todo] = todoReducer([], { type: 'add', text: 'x'.repeat(500), priority: '??' })
    expect(todo.priority).toBe('medium')
    expect(todo.text).toHaveLength(MAX_LENGTH)
  })

  it('pārslēdz izpildīts/neizpildīts', () => {
    const next = todoReducer(sample, { type: 'toggle', id: 'a' })
    expect(next[0].done).toBe(true)
    expect(next[1]).toBe(sample[1])
  })

  it('labo tekstu, bet ignorē tukšu labojumu', () => {
    expect(todoReducer(sample, { type: 'edit', id: 'a', text: ' Labots ' })[0].text).toBe('Labots')
    expect(todoReducer(sample, { type: 'edit', id: 'a', text: '  ' })).toBe(sample)
  })

  it('dzēš uzdevumu un notīra izpildītos', () => {
    expect(todoReducer(sample, { type: 'delete', id: 'a' }).map((t) => t.id)).toEqual(['b'])
    expect(todoReducer(sample, { type: 'clearCompleted' }).map((t) => t.id)).toEqual(['a'])
  })

  it('validē no krātuves nolasītos datus', () => {
    expect(isValidTodo(sample[0])).toBe(true)
    expect(isValidTodo({ id: 1, text: 'x', done: false })).toBe(false)
    expect(isValidTodo(null)).toBe(false)
  })
})

describe('sortTodos', () => {
  const list = [
    { id: '1', text: 'ābols', done: true, priority: 'low' },
    { id: '2', text: 'Zivs', done: false, priority: 'medium' },
    { id: '3', text: 'čipsi', done: false, priority: 'high' },
    { id: '4', text: 'banāns', done: true, priority: 'high' },
    { id: '5', text: 'uzdevums 10', done: false, priority: 'low' },
    { id: '6', text: 'uzdevums 2', done: false, priority: 'medium' },
  ]
  const ids = (todos) => todos.map((t) => t.id)

  it('noklusējums atstāj secību un nemaina sākotnējo masīvu', () => {
    expect(sortTodos(list, DEFAULT_SORT)).toBe(list)
    expect(sortTodos(list, { key: 'nezināms', dir: 'asc' })).toBe(list)
  })

  it('kārto pēc latviešu alfabēta, neņemot vērā lielos burtus, ar cipariem kā skaitļiem', () => {
    // ā pēc a, č pēc c; "uzdevums 2" pirms "uzdevums 10"
    expect(ids(sortTodos(list, { key: 'alpha', dir: 'asc' }))).toEqual(['1', '4', '3', '6', '5', '2'])
    expect(ids(sortTodos(list, { key: 'alpha', dir: 'desc' }))).toEqual(['2', '5', '6', '3', '4', '1'])
    expect(ids(list)).toEqual(['1', '2', '3', '4', '5', '6'])
  })

  it('kārto pēc prioritātes abos virzienos, vienādām saglabājot secību', () => {
    expect(ids(sortTodos(list, { key: 'priority', dir: 'asc' }))).toEqual(['3', '4', '2', '6', '1', '5'])
    expect(ids(sortTodos(list, { key: 'priority', dir: 'desc' }))).toEqual(['1', '5', '2', '6', '3', '4'])
  })

  it('kārto pēc izpildes: neizpildītie vai izpildītie vispirms', () => {
    expect(ids(sortTodos(list, { key: 'status', dir: 'asc' }))).toEqual(['2', '3', '5', '6', '1', '4'])
    expect(ids(sortTodos(list, { key: 'status', dir: 'desc' }))).toEqual(['1', '4', '2', '3', '5', '6'])
  })

  it('klikšķi uz kolonnas: augoši → dilstoši → noklusējums', () => {
    const first = nextSort(DEFAULT_SORT, 'alpha')
    expect(first).toEqual({ key: 'alpha', dir: 'asc' })
    const second = nextSort(first, 'alpha')
    expect(second).toEqual({ key: 'alpha', dir: 'desc' })
    expect(nextSort(second, 'alpha')).toBe(DEFAULT_SORT)
    expect(nextSort(second, 'priority')).toEqual({ key: 'priority', dir: 'asc' })
  })
})
