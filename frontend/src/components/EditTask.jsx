import {useState, useEffect} from 'react';
import {updateTask} from '../api/taskApi'

export default function EditTask({editId, onTaskEdited, viewTask}){
    if(!viewTask){
        return <p>Loading...</p>
    }

    const [title, setTitle] = useState(viewTask.title);
    const [priority, setPriority] = useState(viewTask.priority);
    const [status, setStatus] = useState(viewTask.status);
    const [description, setDescription] = useState(viewTask.description);
    const [dueDate, setDueDate] = useState(viewTask.due_date);
    const [ error, setError ] = useState('');
    const [ success, setSuccess ] = useState('');
    const [ isSaving, setIsSaving ] = useState(false);

    useEffect(() => {
        if (viewTask?.title !== undefined) {
            setTitle(viewTask.title);
        }

        if (viewTask?.status !== undefined) {
            setStatus(viewTask.status);
        }

        if (viewTask?.priority !== undefined) {
            setPriority(viewTask.priority);
        }

        if (viewTask?.description !== undefined) {
            setDescription(viewTask.description);
        }

        if (viewTask?.due_date !== undefined) {
            setDueDate(viewTask.due_date);
        }

    },[viewTask])

    async function handleSave(e){
        e.preventDefault();
        setError('');
        setIsSaving(true);

        try{
            const info = updateTask(editId, {title, priority, status, description, dueDate});
            console.log(info)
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

    return(
        <form onSubmit={handleSave} className='w-full h-full text-[#F5F2EF] flex flex-col gap-4'>
            <h1 className="text-[#F5F2EF] text-[30px] font-bold">Edit Task</h1>
            <div className='w-full h-auto text-sm p-4 grid grid-cols-4 gap-4'>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="id" className="text-sm">ID</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.id}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="title" className="text-sm">Title</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" value={title} onChange={(e) => setTitle(e.target.value)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="priority" className="text-sm">Priority</label>
                    <select className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" defaultValue={priority} onChange={(e) => setPriority(e.target.value)}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="status" className="text-sm">Status</label>
                    <select className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" defaultValue={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="low">Pending</option>
                        <option value="medium">Completed</option>
                    </select>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="due_date" className="text-sm">Due Date</label>
                    <input type="date" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" value={dueDate == 'null' ? '' : dueDate} onChange={(e) => setDueDate(e.target.value)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="completed_at" className="text-sm">Date Completed</label>
                    <input type="date" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.completed_at === null ? '' : viewTask.completed}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="created_at" className="text-sm">Date Created</label>
                    <input type="date" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.created_at}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="updated_at" className="text-sm">Date Updated</label>
                    <input type="date" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.updated_at}/>
                </div>
            </div>
            <div className='text-sm flex flex-col gap-1 p-4'>
                <label htmlFor="description" className="text-sm">Description</label>
                <textarea name="description" id="description" className="w-full h-50 p-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9] resize-none" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
            </div>
            <section className="w-full h-auto p-2 flex flex-row gap-4 justify-end items-end">
                <button type="button" className="text-[#F5F2EF] bg-transparent px-6 py-2  border border-[#494545] rounded-md hover:cursor-pointer hover:bg-[#514E4E]">Clear all</button>
                <button type="submit" disabled={isSaving} className="text-[#F5F2EF] bg-[#70B8D9] px-6 py-2 rounded-md hover:cursor-pointer hover:bg-[#8AC9E5]">
                    {
                        isSaving ? 'Saving...' : 'Save'
                    }
                </button>
            </section>
            { error && <p className="text-[#D5A45F]">{error}</p>}
            { success && <p className="text-[#78A889]">{success}</p>}
        </form>
    )
}