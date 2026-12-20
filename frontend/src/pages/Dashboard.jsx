import {useState, useEffect} from 'react'
import TaskTable from '../components/TaskTable';

export default function Dashboard({activePage, onSelectPage, onSelectSubPage}){

    const [mainPage, setMainPage] = useState('dashboard')
    const [subPage, setSubPage] = useState('')

    useEffect(() => {
        onSelectPage(mainPage);
        onSelectSubPage(subPage);
    }, [mainPage])

    return(
        <div className="w-[94%] h-screen pt-4 pr-4 pb-4">
            <main className="w-full h-full bg-[var(--bg-secondary)] p-8 rounded-xl flex flex-col gap-4">
                <header>
                    <h1 className="text-[var(--text-primary)] text-[30px] font-bold">Dashboard</h1>
                </header>
                <TaskTable activePage={activePage} onSelectPage={setMainPage} onSelectSubPage={setSubPage}/>
            </main>
        </div>
    )
}