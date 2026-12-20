
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    deadline: '',
    status: 'Pending'
  })

  // Fetch assignments from backend
  const fetchAssignments = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/assignments')

      if (!response.ok) {
        throw new Error('Failed to fetch assignments')
      }

      const data = await response.json()
      setAssignments(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAssignments()
  }, [])

  // Handle form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Add assignment
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://localhost:5000/api/assignments',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      )

      if (!response.ok) {
        throw new Error('Failed to add assignment')
      }

      setFormData({
        title: '',
        subject: '',
        deadline: '',
        status: 'Pending'
      })

      setShowForm(false)
      await fetchAssignments()
      setActivePage('Assignments')
    } catch (err) {
      alert(err.message)
    }
  }

  // Delete assignment
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this assignment?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `http://localhost:5000/api/assignments/${id}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Failed to delete assignment')
      }

      await fetchAssignments()
    } catch (err) {
      alert(err.message)
    }
  }

  // Statistics
  const total = assignments.length

  const pending = assignments.filter(
    item => item.status === 'Pending'
  ).length

  const submitted = assignments.filter(
    item => item.status === 'Submitted'
  ).length

  // Reusable assignments table
  const renderAssignmentTable = (items) => {
    if (items.length === 0) {
      return <p className="empty-message">No assignments found.</p>
    }

    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Assignment</th>
              <th>Subject</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map(item => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.subject}</td>
                <td>{item.deadline}</td>
                <td>
                  <span
                    className={
                      item.status === 'Pending'
                        ? 'pending'
                        : 'submitted'
                    }
                  >
                    {item.status}
                  </span>
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  // Dashboard page
  const renderDashboard = () => (
    <>
      <header>
        <div>
          <h1>Student Dashboard</h1>
          <p>Welcome back! Manage your assignments here.</p>
        </div>

        <span className="student-name">Student</span>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Assignments</h3>
          <h1>{total}</h1>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <h1>{pending}</h1>
        </div>

        <div className="stat-card">
          <h3>Submitted</h3>
          <h1>{submitted}</h1>
        </div>
      </section>

      <section className="content-card">
        <h2>Recent Assignments</h2>
        {renderAssignmentTable(assignments.slice(0, 5))}
      </section>
    </>
  )

  // Assignments page
  const renderAssignments = () => (
    <>
      <header>
        <div>
          <h1>Assignments</h1>
          <p>Manage all your academic assignments here.</p>
        </div>

        <span className="student-name">Student</span>
      </header>

      <section className="content-card">
        <div className="assignment-header">
          <h2>All Assignments ({total})</h2>

          <button
            className="primary-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Close Form' : '+ Add Assignment'}
          </button>
        </div>

        {showForm && (
          <form className="assignment-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Assignment title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Submitted">Submitted</option>
            </select>

            <button type="submit" className="save-btn">
              Save Assignment
            </button>
          </form>
        )}

        {renderAssignmentTable(assignments)}
      </section>
    </>
  )

  // My Submissions page
  const renderSubmissions = () => {
    const submittedAssignments = assignments.filter(
      item => item.status === 'Submitted'
    )

    return (
      <>
        <header>
          <div>
            <h1>My Submissions</h1>
            <p>View all your completed and submitted assignments.</p>
          </div>

          <span className="student-name">Student</span>
        </header>

        <section className="content-card">
          <h2>Submitted Assignments ({submittedAssignments.length})</h2>

          {renderAssignmentTable(submittedAssignments)}
        </section>
      </>
    )
  }

  // Profile page
  const renderProfile = () => (
    <>
      <header>
        <div>
          <h1>My Profile</h1>
          <p>View your student information.</p>
        </div>

        <span className="student-name">Student</span>
      </header>

      <section className="content-card profile-card">
        <div className="profile-avatar">S</div>

        <h2>Student Profile</h2>

        <div className="profile-details">
          <div>
            <strong>Name</strong>
            <p>Student</p>
          </div>

          <div>
            <strong>Role</strong>
            <p>Student</p>
          </div>

          <div>
            <strong>Portal</strong>
            <p>Student Assignment Management System</p>
          </div>

          <div>
            <strong>Total Assignments</strong>
            <p>{total}</p>
          </div>
        </div>
      </section>
    </>
  )

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Student Portal</h2>

        <nav>
          {[
            'Dashboard',
            'Assignments',
            'My Submissions',
            'Profile'
          ].map(page => (
            <a
              href="#"
              key={page}
              className={activePage === page ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault()
                setActivePage(page)
                setShowForm(false)
              }}
            >
              {page}
            </a>
          ))}
        </nav>

        <button
          className="logout-btn"
          onClick={() => {
            setActivePage('Dashboard')
            setShowForm(false)
          }}
        >
          Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="main-content">

        {loading && <p>Loading assignments...</p>}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && (
          <>
            {activePage === 'Dashboard' && renderDashboard()}

            {activePage === 'Assignments' && renderAssignments()}

            {activePage === 'My Submissions' && renderSubmissions()}

            {activePage === 'Profile' && renderProfile()}
          </>
        )}

      </main>
    </div>
  )
}

export default App
