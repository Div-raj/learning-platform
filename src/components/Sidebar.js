import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()

  const linkStyle = (path) => ({
    textDecoration: 'none',
    color: location.pathname === path ? '#000' : '#666',
    padding: '10px 12px',
    borderRadius: '8px',
    fontSize: '14px',
    background: location.pathname === path ? '#f5f5f5' : 'transparent'
  })

  return (
    <div style={{ width: '200px', height: '100vh', borderRight: '1px solid #eee', padding: '20px', display: 'flex', flexDirection: 'column' }}>

      <h2 style={{ marginBottom: '30px', color: '#1D9E75' }}>LearnAI</h2>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <Link to='/' style={linkStyle('/')}>Dashboard</Link>
        <Link to='/my-courses' style={linkStyle('/my-courses')}>My Courses</Link>
        <Link to='/instructors' style={linkStyle('/instructors')}>Instructors</Link>
        <Link to='/achievement' style={linkStyle('/achievement')}>Achievement</Link>
        <Link to='/learning-paths' style={linkStyle('/learning-paths')}>Learning Paths</Link>
      </nav>

      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', borderTop: '1px solid #eee' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#E1F5EE', color: '#085041', fontSize: '12px', fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>DR</div>
        <div>
          <p style={{ fontSize: '13px', fontWeight: '500', margin: 0 }}>Divy Raj</p>
          <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>Pro plan</p>
        </div>
      </div>

    </div>
  )
}

export default Sidebar