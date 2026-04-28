import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import MyCourses from './components/MyCourses'

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main style={{ padding: '30px', flex: 1 }}>
          <Routes>
            <Route path='/' element={<Dashboard />} />
            <Route path='/my-courses' element={<MyCourses />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App