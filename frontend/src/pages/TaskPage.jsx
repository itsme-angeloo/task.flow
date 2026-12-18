import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx'
import CreateTaskForm from '../components/CreateTaskForm.jsx'
import ViewTask from '../components/ViewTask.jsx'
import { createTask, getAllTask, getTask } from '../api/taskApi.jsx'

export default function TaskPage(){
    const [ activeTaskPage, setActiveTaskPage ] = useState('');
    const [ tasks, setTasks ] = useState([]);
    const [ viewTaskId, setViewTaskID ] = useState(null);
    const [ viewTask, setViewTask ] = useState(null);

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error);
    }, [])

    useEffect(() => {
        if (!viewTaskId) return;
        getTask(viewTaskId).then((data) => {console.log('getTask returned:', data); setViewTask(data)}).catch(console.error);
    }, [viewTaskId])

    function handleTaskCreated(newTasks){

        setTasks((prev) => [...prev, newTasks]);
    }

    function handleTaskDeleted(deletedId){

        setTasks((prev) => prev.filter((task) => Number(task.id) !== Number(deletedId)))
    }

    function handleDeleteFailed(){
        getAllTask().then(setTasks).catch(console.error)
    }

    return (
        <div className="w-[94%] h-screen pt-4 pr-4 pb-4 flex flex-row gap-4">
            <Navbar tasks={tasks} onTaskDeleted={handleTaskDeleted} onDeleteFailed={handleDeleteFailed} activeTaskPage={activeTaskPage} onSelectPage={setActiveTaskPage} onSelectTask={setViewTaskID}/>
            <main className="w-[80%] h-full bg-[#383737] rounded-xl p-6 flex flex-row justify-center items-center">
                { activeTaskPage === '' && <p className='text-[#F5F2EF]'>Create or select a new task</p>}
                { activeTaskPage === 'create-task' && <CreateTaskForm onTaskCreated={handleTaskCreated}/> }
                { activeTaskPage === 'view-task' && <ViewTask viewTaskId={viewTaskId} viewTask={viewTask}/> }
            </main>
        </div>
    )
}