import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import MyCourses from './components/MyCourses'
import LearningPaths from './components/LearningPaths'
import Achievements from './components/Achievement'
import Instructors from './components/Instructors'

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <main style={{ padding: '30px', flex: 1 }}>
          <Routes>
            <Route path='/' element={<Dashboard />} />
            <Route path='/my-courses' element={<MyCourses />} />
            <Route path='/learning-paths' element={<LearningPaths />} />
            <Route path='/achievement' element={<Achievements />} />
            <Route path ='/instructors' element={<Instructors/>}/>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App