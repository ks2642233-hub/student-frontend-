import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const BASE_URL = 'http://127.0.0.1:8000'

  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [students, setStudent] = useState([])
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditid] = useState('')

  function handelId(event) {
    setId(event.target.value)
  }

  function handelname(event) {
    setName(event.target.value)
  }

  function handelcourse(event) {
    setCourse(event.target.value)
  }

  async function fetchStudentData() {
    if (isEdit === true) {
      const response = await axios.put(BASE_URL + '/student/' + editId, {
        id: id,
        name: name,
        course: course
      })

      window.alert(response.data.message)
    } else {
      const response = await axios.post(BASE_URL + '/student', {
        id: id,
        name: name,
        course: course
      })

      window.alert(response.data.message)
    }
  }

  useEffect(() => {
    fetchStudentData()
  })

  function sendData() {
    const response = axios.post(BASE_URL + '/student')
  }

  function editStudent(student) {
    setId(student.id)
    setName(student.name)
    setCourse(student.course)
    setIsEdit(true)
    setEditid(student.id)
  }

  async function deleteStudent(student) {
    const response = await axios.delete(
      BASE_URL + '/student/' + student.id
    )

    window.alert(response.data.message)
    fetchStudentData()
  }

  return (
    <div>
      <h1>Student Management System</h1>

      <input
        type="number"
        placeholder="student id"
        onChange={handelId}
        value={id}
      />

      <input
        type="text"
        placeholder="student name"
        onChange={handelname}
        value={name}
      />

      <input
        type="text"
        placeholder="student course"
        onChange={handelcourse}
        value={course}
      />

      <button onClick={sendData}>
        {isEdit ? 'update' : 'submit'}
      </button>

      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>NAME</th>
            <th>course</th>
            <th>Edit</th>
            <th>delete</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => {
            return (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => {
                      editStudent(student)
                    }}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => {
                      deleteStudent(student)
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default App
