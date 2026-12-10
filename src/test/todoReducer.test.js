import { describe, expect, it } from 'vitest'
import { MAX_LENGTH, isValidTodo, todoReducer } from '../todoReducer.js'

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
