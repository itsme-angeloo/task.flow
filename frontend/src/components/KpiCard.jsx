import { useState, useEffect } from 'react';
import { getAllTask } from '../api/taskApi';
import { isOverDue } from '../utils/formatDate';

export default function KpiCard(){
    const [ tasks, setTasks ] = useState([]);

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error);
    }, []);

    return (
        <div className="w-full h-auto text-[var(--text-primary)] grid grid-cols-2 gap-4">
            <div className="w-full h-auto bg-[var(--bg-card)] rounded-md border border-[var(--border-default)] p-4 flex flex-col gap-2">
                <p className="text-[var(--text-secondary)] text-sm">Total Task</p>
                <h1 className="text-5xl font-semibold">{tasks.length}</h1>
                <p className="text-[var(--text-secondary)] text-sm">Total created task</p>
            </div>

            <div className="w-full h-auto bg-[var(--bg-card)] rounded-md border border-[var(--border-default)] p-4 flex flex-col gap-2">
                <p className="text-[var(--text-secondary)] text-sm">Completed</p>
                <h1 className="text-5xl font-semibold">{tasks.filter((task) => task.status === 'completed').length}</h1>
                <p className="text-[var(--text-secondary)] text-sm">Task finished</p>
            </div>

            <div className="w-full h-auto bg-[var(--bg-card)] rounded-md border border-[var(--border-default)] p-4 flex flex-col gap-2">
                <p className="text-[var(--text-secondary)] text-sm">Pending</p>
                <h1 className="text-5xl font-semibold">{tasks.filter((task) => task.status === 'pending').length}</h1>
                <p className="text-[var(--text-secondary)] text-sm">Task not completed</p>
            </div>

            <div className="w-full h-auto bg-[var(--bg-card)] rounded-md border border-[var(--border-default)] p-4 flex flex-col gap-2">
                <p className="text-[var(--text-secondary)] text-sm">Overdue</p>
                <h1 className="text-5xl font-semibold">
                    {tasks.filter((task) => 
                        isOverDue(task.due_date)
                        ).length
                    }
                </h1>
                <p className="text-[var(--text-secondary)] text-sm">Past their due date</p>
            </div>
        </div>
    )
}