import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';
import CreateTaskForm from '../components/CreateTaskForm.jsx';
import ViewTask from '../components/ViewTask.jsx';
import EditTask from '../components/EditTask.jsx';
import { createTask, getAllTask, getTask } from '../api/taskApi.jsx'

export default function TaskPage(){
    const [ activeTaskPage, setActiveTaskPage ] = useState('');
    const [ tasks, setTasks ] = useState([]);
    const [ selectedTask, setSelectedTask ] = useState(null);
    const [ viewTask, setViewTask ] = useState(null);
    //const [ editTaskId, setEditTaskId ] = useState(null);

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error);
    }, [])

    useEffect(() => {
        if (!selectedTask) return;

        if(activeTaskPage === 'edit-task'){
            getTask(selectedTask).then((data) => {
                console.log('getTask returned:', data); 
                setViewTask(data);
            }).catch(console.error);

            console.log(activeTaskPage)
        }

        if(activeTaskPage === 'view-task'){
            getTask(selectedTask).then((data) => {
                console.log('getTask returned:', data); 
                setViewTask(data)
            }).catch(console.error);

            console.log(activeTaskPage)
        }

    }, [selectedTask])


    function handleTaskCreated(newTasks){

        setTasks((prev) => [...prev, newTasks]);
    }

    function handleTaskDeleted(deletedId){

        setTasks((prev) => prev.filter((task) => Number(task.id) !== Number(deletedId)))
        setActiveTaskPage('');
    }

    function handleDeleteFailed(){
        getAllTask().then(setTasks).catch(console.error)
    }

    function handleTaskEdited(editId){
        setActiveTaskPage('view-task');

        getTask(editId).then((data) => {
            console.log('getTask returned:', data); 
            setViewTask(data)
        }).catch(console.error);
    }

    return (
        <div className="w-[94%] h-screen pt-4 pr-4 pb-4 flex flex-row gap-4">
            <Navbar tasks={tasks} onTaskDeleted={handleTaskDeleted} onDeleteFailed={handleDeleteFailed} activeTaskPage={activeTaskPage} onSelectPage={setActiveTaskPage} onSelectTask={setSelectedTask}/>
            <main className="w-[80%] h-full bg-[#383737] rounded-xl p-6 flex flex-row justify-center items-center">
                { activeTaskPage === '' && <p className='text-[#F5F2EF]'>Create or select a new task</p>}
                { activeTaskPage === 'create-task' && <CreateTaskForm onTaskCreated={handleTaskCreated}/> }
                { activeTaskPage === 'view-task' && <ViewTask viewTaskId={selectedTask} viewTask={viewTask}/> }
                { activeTaskPage === 'edit-task' && <EditTask editId={selectedTask} onTaskEdited={handleTaskEdited} viewTask={viewTask}/>}
            </main>
        </div>
    )
}