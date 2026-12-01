import { useState, useEffect } from 'react'
import UserList from '../organisms/UserList'
import Spinner from '../atoms/Spinner'
import ErrorMessage from '../atoms/ErrorMessage'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)


    useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} />

  if(loading) return <Spinner/>

  return (
    <main>
      <h1>Users directory</h1>
      <UserList users={users} />
    </main>
  )
}