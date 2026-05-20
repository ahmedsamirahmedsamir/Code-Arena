import { Outlet } from 'react-router-dom'
import { TrieSessionProvider } from '@/contexts/TrieSessionContext'

/** Scopes trie session storage to the landing route only. */
export function TrieSessionLayout() {
  return (
    <TrieSessionProvider>
      <Outlet />
    </TrieSessionProvider>
  )
}
