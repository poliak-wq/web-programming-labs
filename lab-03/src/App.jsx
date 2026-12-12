import { useState } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [users, setUsers] = useState([])
  const [createdPost, setCreatedPost] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadPosts = async () => {
    setLoading(true)
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      setPosts(await res.json())
      setUsers([]); setCreatedPost(null)
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  const loadUsers = async () => {
    setLoading(true)
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=5')
      setUsers(await res.json())
      setPosts([]); setCreatedPost(null)
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  const createPost = async () => {
    setLoading(true)
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: 'Мой новый пост на React',
          body: 'Создано через React и fetch API',
          userId: 1,
        }),
      })
      setCreatedPost(await res.json())
      setPosts([]); setUsers([])
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  return (
    <div className="container">
      <h1>Лабораторная работа №3: React и JSONPlaceholder API</h1>
      <div className="controls">
        <button onClick={loadPosts}>Загрузить посты</button>
        <button onClick={loadUsers}>Загрузить пользователей</button>
        <button onClick={createPost}>Создать пост</button>
      </div>
      {loading && <p className="loading">Загрузка...</p>}
      <div className="output">
        {posts.map(p => (
          <div key={p.id} className="card">
            <h3>{p.title}</h3><p>{p.body}</p>
          </div>
        ))}
        {users.map(u => (
          <div key={u.id} className="card">
            <h3>{u.name}</h3>
            <p><strong>Email:</strong> {u.email}</p>
            <p><strong>Телефон:</strong> {u.phone}</p>
          </div>
        ))}
        {createdPost && (
          <div className="card success">
            <h3>Пост создан!</h3>
            <p><strong>ID:</strong> {createdPost.id}</p>
            <p><strong>Заголовок:</strong> {createdPost.title}</p>
            <p><strong>Текст:</strong> {createdPost.body}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App