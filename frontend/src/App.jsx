import { useState } from 'react'
import './App.css'
import IconRail from './components/IconRail.jsx'
import Dashboard from './pages/Dashboard.jsx'
import TaskPage from './pages/TaskPage.jsx'

import './index.css'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [subPage, setSubPage] = useState('');


  return (
    <div className="w-full h-screen bg-[var(--bg-main)] flex flex-row overflow-hidden">
      <IconRail activePage={activePage} onSelectPage={setActivePage}/>

      { activePage === 'dashboard' && <Dashboard activePage={activePage} onSelectPage={setActivePage} onSelectSubPage={setSubPage}/>}
      { activePage === 'tasks' && <TaskPage subPage={subPage}/>}
    </div>
  )
}
