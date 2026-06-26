import React, { useEffect, useState } from 'react'

const KEY = "test_zanroo"
const emptyForm = { name: "", age: "", nickname: "" };
const dataUsers = [{ id: 1, name: 'Panida', age: 28, nickname: 'Pim' }]
const inputStyle = "border border-gray-300 rounded px-2 py-1 text-sm w-full focus:outline-none focus:border-blue-400"

function Userform() {
  const [userList, setUserList] = useState(() => {
    try {
      const stored = localStorage.getItem(KEY)
      return stored ? JSON.parse(stored) : dataUsers
    } catch (error) {
      console.log(error)
      return dataUsers
    }
  })
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(userList))
    } catch (error) {
      console.log(error)
    }
  }, [userList])

  const setField = (field, value) => setForm(prev => ({ ...prev, [field]: value }))
  const startEdit = (user) => { setEditId(user.id); setForm(user) }
  const startAdd = () => { setEditId(0); setForm(emptyForm) }
  const stopEdit = () => setEditId(null)

  const hdlSaveEdit = (id) => {
    try {
      setUserList(prev => prev.map(u => u.id === id ? { ...u, ...form, age: Number(form.age) } : u))
      stopEdit()
    } catch (error) {
      console.log(error)
    }
  }

  const hdlSaveAdd = () => {
    try {
      if (!form.name.trim()) return
      const newId = userList.length > 0 ? Math.max(...userList.map(u => u.id)) + 1 : 1
      setUserList(prev => [...prev, { id: newId, ...form, age: Number(form.age) }])
      stopEdit()
    } catch (error) {
      console.log(error)
    }
  }

  const hdlDelete = (id) => {
    try {
      setUserList(prev => prev.filter(u => u.id !== id))
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow p-6 w-full max-w-2xl">
        <p className="text-xl font-semibold text-gray-800 mb-4">User Form</p>

        <div className="border border-gray-200 rounded overflow-hidden text-sm">

          <div className="flex bg-gray-50 border-b border-gray-200">
            <div className="w-1/4 px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Name</div>
            <div className="w-1/4 px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Age</div>
            <div className="w-1/4 px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Nickname</div>
            <div className="w-1/4 px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Action</div>
          </div>

          {userList.map(user => (
            editId === user.id ? (

              <div key={user.id} className="flex items-center bg-yellow-50 border-b border-gray-100">
                <div className="w-1/4 px-4 py-2">
                  <input className={inputStyle} value={form.name} onChange={e => setField("name", e.target.value)} />
                </div>
                <div className="w-1/4 px-4 py-2">
                  <input className={inputStyle} type="number" value={form.age} onChange={e => setField("age", e.target.value)} />
                </div>
                <div className="w-1/4 px-4 py-2">
                  <input className={inputStyle} value={form.nickname} onChange={e => setField("nickname", e.target.value)} />
                </div>
                <div className="w-1/4 px-4 py-2 flex gap-2">
                  <button className="bg-green-600 text-white text-xs px-3 py-1 rounded" onClick={() => hdlSaveEdit(user.id)}>Save</button>
                  <button className="bg-gray-400 text-white text-xs px-3 py-1 rounded" onClick={stopEdit}>Cancel</button>
                </div>
              </div>

            ) : (

              <div key={user.id} className="flex items-center border-b border-gray-100">
                <div className="w-1/4 px-4 py-2 text-gray-700">{user.name}</div>
                <div className="w-1/4 px-4 py-2 text-gray-700">{user.age}</div>
                <div className="w-1/4 px-4 py-2 text-gray-700">{user.nickname}</div>
                <div className="w-1/4 px-4 py-2 flex gap-2">
                  <button className="bg-blue-500 text-white text-xs px-3 py-1 rounded cursor-pointer" onClick={() => startEdit(user)}>Edit</button>
                  <button className="bg-red-500 text-white text-xs px-3 py-1 rounded cursor-pointer" onClick={() => hdlDelete(user.id)}>Delete</button>
                </div>
              </div>

            )
          ))}

          {editId === 0 && (
            <div className="flex items-center bg-yellow-50">
              <div className="w-1/4 px-4 py-2">
                <input className={inputStyle} placeholder="Name" value={form.name} onChange={e => setField("name", e.target.value)} />
              </div>
              <div className="w-1/4 px-4 py-2">
                <input className={inputStyle} type="number" placeholder="Age" value={form.age} onChange={e => setField("age", e.target.value)} />
              </div>
              <div className="w-1/4 px-4 py-2">
                <input className={inputStyle} placeholder="Nickname" value={form.nickname} onChange={e => setField("nickname", e.target.value)} />
              </div>
              <div className="w-1/4 px-4 py-2 flex gap-2">
                <button className="bg-green-600 text-white text-xs px-3 py-1 rounded cursor-pointer" onClick={hdlSaveAdd}>Save</button>
                <button className="bg-gray-400 text-white text-xs px-3 py-1 rounded cursor-pointer" onClick={stopEdit}>Cancel</button>
              </div>
            </div>
          )}

        </div>

        {editId !== 0 && (
          <button className="mt-4 bg-gray-800 text-white text-sm px-4 py-2 rounded cursor-pointer" onClick={startAdd}>Add</button>
        )}
      </div>
    </div>
  )
}

export default Userform