import { useState } from 'react';
import IconRail from '../components/IconRail.jsx';
import Dashboard from './Dashboard.jsx';
import TaskPage from './TaskPage.jsx';

export default function UserPage(){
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