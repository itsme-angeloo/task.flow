import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx'
import CreateTaskForm from '../components/CreateTaskForm.jsx'
import { createTask, getAllTask } from '../api/taskApi.jsx'

export default function TaskPage(){
    const [ activeTaskPage, setActiveTaskPage ] = useState('');
    const [ tasks, setTasks ] = useState([]);

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error)
    }, [])

    async function handleTaskCreated(newTasks){

        setTasks((prev) => [...prev, newTasks]);
    }

    return (
        <div className="w-[94%] h-screen pt-4 pr-4 pb-4 flex flex-row gap-4">
            <Navbar tasks={tasks} activeTaskPage={activeTaskPage} onSelectPage={setActiveTaskPage} updatedTasks={tasks}/>
            <main className="w-[80%] h-full bg-[#383737] rounded-xl p-6">
                { activeTaskPage === 'create-task' && <CreateTaskForm onTaskCreated={handleTaskCreated}/>}
            </main>
        </div>
    )
}