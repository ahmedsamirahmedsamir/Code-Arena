import { Outlet } from 'react-router-dom'
import { TrieSessionProvider } from '@/contexts/TrieSessionContext'

/** Scopes trie session storage to the trie page only. */
export function TrieSessionLayout() {
  return (
    <TrieSessionProvider>
      <Outlet />
    </TrieSessionProvider>
  )
}
