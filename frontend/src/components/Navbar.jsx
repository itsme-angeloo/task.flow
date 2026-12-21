import { useEffect, useState } from 'react';
import {getAllTask, deleteTask} from '../api/taskApi.jsx'
import ConfirmAction from './ConfirmModal.jsx';
import {File, EllipsisVertical, ArrowDownWideNarrow, Plus, SquarePen, Trash, FilePlusCorner} from 'lucide-react';

export default function Navbar({ tasks, onTaskDeleted, onDeleteFailed, activeTaskPage, onSelectPage, onSelectTask }){

    //const [tasks, setTasks] = useState([]);
    const [ numberOfTasks, setNumberOfTasks ] = useState(10)
    const [ isOpenAction, setIsOpenAction ] = useState(false)
    const [ selectedTask, setSelectedTask ] = useState(null);
    const [ activeTask, setActiveTask ] = useState(null);
    const [ openModal, setOpenModal ] = useState(false);
    const [ deleteId, setDeleteId ] = useState(null);

    const rTasks = [...tasks].reverse()

    const visibleTasks = rTasks.slice(0, numberOfTasks)

    function handleConfirm(confirm){
        if(confirm){
            handleDelete(deleteId);
        }
    }

    async function handleDelete(taskId){
        const ok = await deleteTask(taskId)
        onTaskDeleted(taskId);
        setDeleteId(null);
        
        if(!ok){
            onDeleteFailed();
        }

    }

    function isActive(id){
        return activeTask === id;
    }

    return (
        <div className="w-[20%] h-full bg-[var(--bg-secondary)] p-4 rounded-xl flex flex-col">

            <div className='w-full h-auto mb-4 flex flex-row justify-between items-center gap-1'>
                <input type="text" className='w-[90%] h-4 px-4 py-4 bg-[var(--input-bg)] text-sm text-[var(--input-text)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-hover)]' placeholder='Search task'/>
                <ArrowDownWideNarrow className='w-5 h-full text-[#F5F2EF]'/>
            </div>

            <p className="text-[var(--text-primary)] text-sm font-medium mb-2">Tasks</p>

            <div className="w-full h-[90%]  overflow-y-scroll flex flex-col ">
                {
                    
                    //visibleTasks.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
                    visibleTasks.map((task) => (
                        <div key={task.id} className={`w-full h-10 px-2 py-1 text-left text-[var(--text-primary)] text-sm flex flex-row items-center gap-2 hover:bg-[var(--selected-bg)] rounded-sm ${isActive(task.id) ? `bg-[var(--selected-bg)] border-l-3 border-l-[var(--accent-pressed)]` : `bg-transparent`}`}>
                            <div onClick={() => {
                                    onSelectTask(task.id); 
                                    onSelectPage('view-task');
                                    setActiveTask(task.id)
                                }} className='w-[90%] flex flex-row items-center gap-2 hover:cursor-pointer'>
                                <File className="w-4 text-[#F5F2EF]" />
                                <p className='w-[95%] text-nowrap overflow-hidden truncate'>{task.title}</p>
                            </div>
                            <div className='w-[5%] relative'>
                                <EllipsisVertical className='w-4 z-1' onMouseEnter={() => {
                                    setIsOpenAction(true);
                                    setSelectedTask(task.id)}}
                                    onMouseLeave={() => { setIsOpenAction(false); 
                                    setSelectedTask(null)
                                    }}/>
                                <div onMouseEnter={() => {setIsOpenAction(true); setSelectedTask(task.id)}} onMouseLeave={() => { setIsOpenAction(false); setSelectedTask(null)}} className={`w-auto h-auto bg-[var(--bg-secondary)] px-2 py-2 absolute -top-[10%] right-full flex flex-col shadow-black shadow-2xl rounded-md ${(isOpenAction === true && selectedTask === task.id) ? `block` : `hidden`} z-10`}>
                                    <p onClick={() => {
                                        onSelectTask(task.id); 
                                        onSelectPage('edit-task');
                                        setActiveTask(task.id);
                                        setIsOpenAction(false)
                                        }} className='w-full py-1 pl-2 pr-15 hover:bg-[var(--btn-primary-bg)] rounded-sm hover:cursor-pointer flex flex-row items-center gap-1'>
                                        <SquarePen className='w-4 h-4' />
                                        Edit
                                    </p>
                                    <p onClick={() => {
                                        setOpenModal(true)
                                        setDeleteId(task.id)
                                        //handleDelete(task.id);
                                        setIsOpenAction(false)
                                        }} className='w-full py-1 pl-2 pr-15 hover:bg-[var(--btn-danger-bg)] rounded-sm hover:cursor-pointer flex flex-row items-center gap-1'>
                                        <Trash className="w-4 h-4" />
                                        Delete
                                    </p>
                                </div>
                            </div>
                        </div> 
                    ))
                }
                { numberOfTasks <= tasks.length && 
                <p onClick={() => setNumberOfTasks(numberOfTasks + 10)} className="text-[var(--text-muted)] text-sm text-center mt-2">
                    See more
                </p>
                }
            </div>

            <button onClick={() => {
                onSelectPage('create-task');
                setActiveTask(null)
            } }
            type="button" className="w-full h-auto p-2 mb-4 bg-[var(--btn-primary-bg)] text-sm text-[var(--text-primary)] rounded-md flex flex row justify-center items-center gap-2 hover:cursor-pointer hover:bg-[var(--btn-primary-hover)]">{<FilePlusCorner className='w-4 h-4' />}</button>

            {openModal === true && <ConfirmAction type={'delete-task'} onConfirm={handleConfirm} isModalOpen={setOpenModal}/>}
        </div>
    )
}