import { useEffect, useState } from 'react'
import { DEFAULT_SORT, SORTS } from '../todoReducer.js'

export const SORT_STORAGE_KEY = 'wadt-todo-sort-v1'

// Krātuvē glabā kā "kolonna:virziens", piem. "priority:desc".
function loadSort() {
  try {
    const [key, dir] = (localStorage.getItem(SORT_STORAGE_KEY) ?? '').split(':')
    return SORTS[key] && (dir === 'asc' || dir === 'desc') ? { key, dir } : DEFAULT_SORT
  } catch {
    return DEFAULT_SORT
  }
}

// Izvēlētā kārtošana, kas saglabājas pārlūkā tāpat kā pats saraksts.
export function useSort() {
  const [sort, setSort] = useState(loadSort)

  useEffect(() => {
    try {
      localStorage.setItem(SORT_STORAGE_KEY, `${sort.key}:${sort.dir}`)
    } catch {
      // Ja saglabāt neizdodas, kārtošana strādā līdz lapas pārlādei.
    }
  }, [sort])

  return [sort, setSort]
}
