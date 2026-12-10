import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'
import { STORAGE_KEY } from '../hooks/useTodos.js'

async function addTodo(user, text) {
  await user.type(screen.getByLabelText('Jauns uzdevums'), text)
  await user.click(screen.getByRole('button', { name: 'Pievienot' }))
}

function listItems() {
  const list = screen.queryByRole('list', { name: 'Uzdevumu saraksts' })
  return list ? within(list).getAllByRole('listitem') : []
}

describe('ToDo lietotne', () => {
  it('sākumā rāda tukša saraksta paziņojumu', () => {
    render(<App />)
    expect(screen.getByText(/Saraksts ir tukšs/)).toBeInTheDocument()
  })

  it('pievieno uzdevumus un iztīra ievades lauku', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTodo(user, 'Nopirkt pienu')
    await addTodo(user, 'Uzrakstīt atskaiti{enter}')

    expect(listItems()).toHaveLength(2)
    expect(listItems()[0]).toHaveTextContent('Uzrakstīt atskaiti')
    expect(screen.getByLabelText('Jauns uzdevums')).toHaveValue('')
  })

  it('tukšam uzdevumam rāda kļūdas paziņojumu', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Pievienot' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Ieraksti uzdevuma tekstu')
    expect(listItems()).toHaveLength(0)

    await user.type(screen.getByLabelText('Jauns uzdevums'), 'a')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('atzīmē kā izpildītu, filtrē un atjauno progresu', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTodo(user, 'Viens')
    await addTodo(user, 'Divi')

    await user.click(screen.getByRole('checkbox', { name: /Viens/ }))
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50')

    await user.click(screen.getByRole('button', { name: /Aktīvie/ }))
    expect(listItems()).toHaveLength(1)
    expect(listItems()[0]).toHaveTextContent('Divi')

    await user.click(screen.getByRole('button', { name: /Izpildītie/ }))
    expect(listItems()[0]).toHaveTextContent('Viens')
  })

  it('dzēš uzdevumu un notīra izpildītos', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTodo(user, 'Paliek')
    await addTodo(user, 'Dzēšams')
    await addTodo(user, 'Izpildīts')

    await user.click(screen.getByRole('button', { name: 'Dzēst: Dzēšams' }))
    expect(screen.queryByText('Dzēšams')).not.toBeInTheDocument()

    await user.click(screen.getByRole('checkbox', { name: /Izpildīts/ }))
    await user.click(screen.getByRole('button', { name: 'Notīrīt izpildītos' }))
    expect(listItems().map((li) => li.textContent)).toEqual([expect.stringContaining('Paliek')])
  })

  it('labo uzdevumu ar Enter un atceļ ar Escape', async () => {
    const user = userEvent.setup()
    render(<App />)
    await addTodo(user, 'Vecs teksts')

    await user.click(screen.getByRole('button', { name: 'Labot: Vecs teksts' }))
    const editor = screen.getByLabelText('Labot uzdevumu')
    await user.clear(editor)
    await user.type(editor, 'Jauns teksts{enter}')
    expect(screen.getByText('Jauns teksts')).toBeInTheDocument()

    await user.dblClick(screen.getByText('Jauns teksts'))
    await user.type(screen.getByLabelText('Labot uzdevumu'), ' — nesaglabāt{escape}')
    expect(screen.getByText('Jauns teksts')).toBeInTheDocument()
  })

  it('saglabā sarakstu localStorage un ielādē to atkārtoti', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await addTodo(user, 'Saglabāts uzdevums')
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))[0].text).toBe('Saglabāts uzdevums')

    unmount()
    render(<App />)
    expect(screen.getByText('Saglabāts uzdevums')).toBeInTheDocument()
  })

  it('neizdodas ar bojātiem datiem krātuvē', () => {
    localStorage.setItem(STORAGE_KEY, '{nav json')
    render(<App />)
    expect(screen.getByText(/Saraksts ir tukšs/)).toBeInTheDocument()
  })
})
