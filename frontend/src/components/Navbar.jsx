import { useEffect, useState } from 'react';
import {getAllTask, deleteTask} from '../api/taskApi.jsx'
import {StickyNote, EllipsisVertical, ArrowDownWideNarrow} from 'lucide-react';

export default function Navbar({ tasks, onTaskDeleted, onDeleteFailed, activeTaskPage, onSelectPage, onSelectTask }){

    //const [tasks, setTasks] = useState([]);
    const [numberOfTasks, setNumberOfTasks] = useState(20)
    const [isOpenAction, setIsOpenAction] = useState(false)
    const [selectedTask, setSelectedTask] = useState(null);

    const rTasks = [...tasks].reverse()

    const visibleTasks = rTasks.slice(0, numberOfTasks)

    /*useEffect(() => {
        getAllTask().then(setTasks).catch(console.error)
    }, [])*/

    async function handleDelete(taskId){
        const ok = await deleteTask(taskId)
        onTaskDeleted(taskId);
        
        if(!ok){
            onDeleteFailed();
        }

    }

    return (
        <div className="w-[20%] h-full bg-[#383737] p-4 rounded-xl flex flex-col">
            
            <button onClick={() => onSelectPage('create-task')} type="button" className="w-full h-auto p-2 mb-4 bg-[#232222] text-sm text-[#F5F2EF] font-semibold rounded-md hover:cursor-pointer">+ Create New Task</button>

            <div className='w-full h-auto mb-4 flex flex-row justify-between items-center gap-1'>
                <input type="text" className='w-[90%] h-4 px-4 py-4 bg-[#302E2E] text-sm text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]' placeholder='Search task'/>
                <ArrowDownWideNarrow className='w-5 h-full text-[#F5F2EF]'/>
            </div>

            <p className="text-[#F5F2EF] text-sm font-medium mb-2">Tasks</p>

            <div className="w-full h-[80%]  overflow-y-scroll flex flex-col">
                {
                    //visibleTasks.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
                    visibleTasks.map((task) => (
                        <div key={task.id} className="w-full h-10 px-2 py-1 text-left text-[#F5F2EF] text-sm flex flex-row items-center gap-2 hover:bg-[#232222] rounded-sm">
                            <div onClick={() => {onSelectTask(task.id); onSelectPage('view-task')}} className='w-[90%] flex flex-row items-center gap-2 hover:cursor-pointer'>
                                <StickyNote className="w-4 text-[#F5F2EF]" />
                                <p className='w-[95%] text-nowrap overflow-hidden truncate'>{task.title}</p>
                            </div>
                            <div className='w-[5%] relative'>
                                <EllipsisVertical className='w-4 z-1' onMouseEnter={() => {setIsOpenAction(true); setSelectedTask(task.id)}} onMouseLeave={() => { setIsOpenAction(false); setSelectedTask(null)}}/>
                                <div onMouseEnter={() => {setIsOpenAction(true); setSelectedTask(task.id)}} onMouseLeave={() => { setIsOpenAction(false); setSelectedTask(null)}} className={`w-auto h-auto bg-[#383737] px-2 py-2 absolute -top-[10%] right-full flex flex-col shadow-black shadow-2xl rounded-md ${(isOpenAction === true && selectedTask === task.id) ? `block` : `hidden`} z-10`}>
                                    <p onClick={() => {onSelectTask(task.id); onSelectPage('edit-task');}} className='w-full py-1 pl-2 pr-15 hover:bg-[#232222] rounded-md hover:cursor-pointer'>Edit</p>
                                    <p onClick={() => {handleDelete(task.id), setIsOpenAction(false)}} className='w-full py-1 pl-2 pr-15 hover:bg-[#232222] rounded-md hover:cursor-pointer'>Delete</p>
                                </div>
                            </div>
                        </div> 
                    ))
                }
                { numberOfTasks <= tasks.length && 
                <p onClick={() => setNumberOfTasks(numberOfTasks + 10)} className="text-[#F5F2EF] text-sm text-center mt-2">
                    See more
                </p>
                }
            </div>
        </div>
    )
}