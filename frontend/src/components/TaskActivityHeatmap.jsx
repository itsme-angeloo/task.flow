import { useState, useEffect } from 'react';
import { getAllTask } from '../api/taskApi';

export default function TaskActivityHeatmap(){
    const [ tasks, setTasks ] = useState([]);

    const dateNow = new Date();
    let completedTasks = []
    let pendingTasks = []
    let monthWithCompletedStatus = [];
    let monthWithPendingStatus = [];

    const months = [];
    const dates = [];

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error);
    }, [])

    completedTasks = tasks.filter((task) => task.status === 'completed');
    pendingTasks = tasks.filter((task) => task.status === 'pending');

    completedTasks.map((task) => {
        monthWithCompletedStatus.push(task.completed_at);
    });

    pendingTasks.map((task) => {
        monthWithPendingStatus.push(task.created_at);
    });

    for(let i = 5; i  >= 0; i-- ){
        const date = new Date(dateNow.getFullYear(), (dateNow.getMonth() + 1) - i, 0);
        const monthName = date.toLocaleString('default', { month : 'short' } );

        const month = String(date.getMonth() + 1).padStart(2, '0')

        for(let j = 1; j <= date.getDate(); j++){
            const day = String(j).padStart(2, '0');
            dates.push(`${date.getFullYear()}-${month}-${day}`);
        }

        months.push(monthName);
    }

    return (
        <div className='w-full h-50 p-4 bg-[var(--bg-card)] flex flex-col'>
            <div className='w-full h-auto grid grid-cols-6 gap-2'>
                {
                    months.map((month) => (
                        <div className='w-full py-1'>
                            <h1 className='text-[var(--text-primary)] text-sm text-center'>{month}</h1>
                        </div>
                    ))
                }
            </div>
            <div className='w-full h-auto py-1 grid grid-flow-col grid-rows-7 gap-1'>
                {
                    dates.map((date) => (
                        <div className={`w-4 h-4 rounded-sm ${monthWithCompletedStatus.some(ts => ts.startsWith(date)) ? `bg-[var(--heatmap-completed)]` : monthWithPendingStatus.some(ts => ts.startsWith(date)) ? `bg-[var(--heatmap-pending)]` : `bg-[var(--heatmap-no-activity)]`}`}>
                        </div>
                    ))
                }
            </div>
        </div>  
    )
}