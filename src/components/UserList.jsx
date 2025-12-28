function UserList({ users }) {
  return (
    <ul>
      {users.length ? (
        users.map((user) => <li key={user.id}>{user.name}</li>)
      ) : (
        <li>Ничего не найдено</li>
      )}
    </ul>
  )
}

export default UserList
