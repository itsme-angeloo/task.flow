import { useState, useEffect } from 'react'
import TaskTable from '../components/TaskTable';
import KpiCard from '../components/KpiCard';

export default function Dashboard({activePage, onSelectPage, onSelectSubPage}){

    const [ mainPage, setMainPage ] = useState('dashboard');
    const [ subPage, setSubPage ] = useState('');

    useEffect(() => {
        onSelectPage(mainPage);
        onSelectSubPage(subPage);
    }, [mainPage])

    return(
        <div className="w-[94%] h-full pt-4 pr-4 pb-4">
            <main className="w-full h-full bg-[var(--bg-secondary)] rounded-xl overflow-y-scroll">
                <div className="w-full h-auto p-8 flex flex-col gap-4">
                    <header>
                        <h1 className="text-[var(--text-primary)] text-[30px] font-bold">Dashboard</h1>
                    </header>
                    <KpiCard />
                    <div className='w-full h-50 p-2 bg-[var(--bg-card)] rounded-md'>
                        <h1>HeatMap</h1>
                    </div>
                    <TaskTable activePage={activePage} onSelectPage={setMainPage} onSelectSubPage={setSubPage}/>
                </div>
            </main>
        </div>
    )
}