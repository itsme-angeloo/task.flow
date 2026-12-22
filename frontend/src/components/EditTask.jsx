import { useState, useEffect } from 'react';
import { updateTask } from '../api/taskApi';
import ConfirmAction from './ConfirmModal';
import { Save, CircleMinus } from 'lucide-react';

export default function EditTask({ editId, onTaskEdited, viewTask }){
    const [ title, setTitle ] = useState(viewTask?.title || '');
    const [ priority, setPriority] = useState(viewTask?.priority || '');
    const [ status, setStatus ] = useState(viewTask?.status || '');
    const [ description, setDescription ] = useState(viewTask?.description || '');
    const [ due_date, setDueDate ] = useState(viewTask?.due_date || '');
    const [ error, setError ] = useState('');
    const [ success, setSuccess ] = useState('');
    const [ isSaving, setIsSaving ] = useState(false);

    const [ openModal, setOpenModal ] = useState(false);

    useEffect(() => {
        if(!viewTask) return;

        if (viewTask?.title !== undefined) {
            setTitle(viewTask.title || '');
        }

        if (viewTask?.status !== undefined) {
            setStatus(viewTask.status || '');
        }

        if (viewTask?.priority !== undefined) {
            setPriority(viewTask.priority || '');
        }

        if (viewTask?.description !== undefined) {
            setDescription(viewTask.description || '');
        }

        if (viewTask?.due_date !== undefined) {
            setDueDate(viewTask.due_date || '');
        }

    },[viewTask])

    if(!viewTask){
        return <p>Loading...</p>
    }

    function handleConfirm(confirm){
        if(confirm){
            handleSave();
        }
    }

    async function handleSave(){
        setError('');
        setIsSaving(true);

        try{
            const info = updateTask(editId, {title, priority, status, description, due_date});
            onTaskEdited(editId);

            setSuccess('Task updated successfully!');
            setTimeout(() => {
                setSuccess('')
            }, 2000)
        }catch(e){
            setError(e.message);
        }finally{
            setIsSaving(false)
        }

    }

    function resetChanges(){
        setTitle(viewTask.title);
        setDescription(viewTask.description);
        setStatus(viewTask.status);
        setPriority(viewTask.priority);
        setDueDate(viewTask.due_date);
    }

    return(
        <form onSubmit={(e) => {
            e.preventDefault();
            setOpenModal(true)
            }} className='w-full h-full text-[var(--text-primary)] flex flex-col gap-4'>
            <h1 className="text-[var(--text-primary)] text-[30px] font-bold px-3">Edit Task</h1>
            <div className='w-full h-auto text-sm px-3 py-4 grid grid-cols-4 gap-4'>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="id" className="text-sm text-[var(--text-secondary)]">ID</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-disabled)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none disabled:opacity-100 disabled:[-webkit-text-fill-color:var(--text-disabled)]" disabled value={viewTask.id}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="title" className="text-sm text-[var(--text-secondary)]">Title</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[#F5F2EF] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none" value={title} onChange={(e) => setTitle(e.target.value)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="priority" className="text-sm text-[var(--text-secondary)]">Priority</label>
                    <select className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none" defaultValue={priority} onChange={(e) => setPriority(e.target.value)}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="status" className="text-sm text-[var(--text-secondary)]">Status</label>
                    <select className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none" defaultValue={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="due_date" className="text-sm text-[var(--text-secondary)]">Due Date</label>
                    <input type="date" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)]" value={due_date == 'null' ? '' : due_date} onChange={(e) => setDueDate(e.target.value)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="completed_at" className="text-sm text-[var(--text-secondary)]">Date Completed</label>
                    <input type="date" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-disabled)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none disabled:opacity-100 disabled:[-webkit-text-fill-color:var(--text-disabled)]" disabled value={viewTask.completed_at === null ? '' : viewTask.completed}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="created_at" className="text-sm text-[var(--text-secondary)]">Date Created</label>
                    <input type="date" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-disabled)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none disabled:opacity-100 disabled:[-webkit-text-fill-color:var(--text-disabled)]" disabled value={viewTask.created_at}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="updated_at" className="text-sm text-[var(--text-secondary)]">Date Updated</label>
                    <input type="date" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-disabled)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none disabled:opacity-100 disabled:[-webkit-text-fill-color:var(--text-disabled)]" disabled value={viewTask.updated_at}/>
                </div>
            </div>
            <div className='text-sm flex flex-col gap-1 p-4'>
                <label htmlFor="description" className="text-sm text-[var(--text-secondary)]">Description</label>
                <textarea name="description" id="description" className="w-full h-50 p-3 bg-[var(--input-bg)] text-[var(--text-primary)] border border-[var(--input-border)] rounded-md hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none resize-none" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
            </div>
            <section className="w-full h-auto p-2 flex flex-row gap-4 justify-end items-end">
                <button onClick={() => resetChanges()} type="button" className="text-[var(--btn-primary-text)] bg-transparent px-6 py-2  border border-[var(--border-default)] rounded-md hover:cursor-pointer hover:bg-[var(--btn-secondary-hover)] flex flex-row justify-center items-center gap-2">
                    <CircleMinus className='w-4 h-4'/>
                    Reset All
                </button>
                <button type="submit" disabled={isSaving} className="text-[var(--btn-primary-text)] bg-[var(--btn-primary-bg)] px-6 py-2 rounded-md hover:cursor-pointer hover:bg-[var(--btn-primary-hover)] flex flex-row justify-center items-center gap-2">
                    <Save className='w-4 h-4'/>
                    {
                        isSaving ? 'Saving...' : 'Save'
                    }
                </button>
            </section>
            { error && <p className="text-[#D5A45F]">{error}</p>}
            { success && <p className="text-[#78A889]">{success}</p>}
            { openModal === true && <ConfirmAction type={'save-edit'} onConfirm={handleConfirm} isModalOpen={setOpenModal}/>}
        </form>
    )
}