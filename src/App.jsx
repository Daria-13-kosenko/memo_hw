import { useState, useCallback, useMemo } from 'react'
import UserList from './components/UserList'

const initialUsers = [
  { id: 1, name: 'Alice Johnson' },
  { id: 2, name: 'Bob Smith' },
  { id: 3, name: 'Charlie Brown' },
  { id: 4, name: 'David Miller' },
  { id: 5, name: 'Eva Green' },
]

function App() {
  const [filter, setFilter] = useState('')

  const filterUsers = useCallback((filterText) => {
    const normalized = filterText.trim().toLowerCase()

    if (!normalized) {
      return initialUsers
    }

    return initialUsers.filter((user) =>
      user.name.toLowerCase().includes(normalized)
    )
  }, [])

  const filteredUsers = useMemo(() => {
    return filterUsers(filter)
  }, [filter, filterUsers])

  return (
    <div
      style={{
        maxWidth: '400px',
        margin: '0 auto',
        fontFamily: 'sans-serif',
      }}
    >
      <h1>Фильтрация пользователей</h1>

      <input
        type="text"
        placeholder="Введите имя для фильтрации..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '16px' }}
      />

      <UserList users={filteredUsers} />
    </div>
  )
}

export default App
