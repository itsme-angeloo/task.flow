import { useState } from 'react';
import { createTask, getAllTask } from '../api/taskApi.jsx'

export default function CreateTaskForm({ onTaskCreated }){  
    const [ title, setTitle ] = useState('');
    const [ description, setDescription ] = useState('');
    const [ priority, setPriority ] = useState('medium');
    const [ status, setStatus ] = useState('pending');
    const [ dueDate, setDueDate ] = useState('');
    const [ error, setError ] = useState('');
    const [ success, setSuccess ] = useState('');
    const [ isSaving, setIsSaving ] = useState(false);

    async function handleSubmit(e){
        e.preventDefault();
        setError('');
        setIsSaving(true);

        try{
            const newTask = await createTask({title, description, priority, status, dueDate})
            onTaskCreated(newTask);
            clearAllField();

            setSuccess('Task created successfully!')

            setTimeout(() => {
                setSuccess('')
            }, 2000)
        }catch(e){
            setError(e.message);
        }finally{
            setIsSaving(false);
        }
    }

    function clearAllField(){
        setTitle('');
        setPriority('');
        setStatus('pending');
        setDueDate('');
        setDescription('');
    }

    return (
        <form onSubmit={handleSubmit} className="w-full h-full flex flex-col gap-4">
            <h1 className="text-[#F5F2EF] text-[30px] font-bold">New Task</h1>
            <section className="w-full h-auto h-10 px-3 text-[#F5F2EF] grid grid-cols-4 gap-4">
                <div className="flex flex-col gap-2">
                    <label htmlFor="task-title" className="text-sm">Title</label>
                    <input value={title} name="task-title" id="task-title" type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" onChange={(e) => setTitle(e.target.value)} placeholder='Task title' required/>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="task-priority" className="text-sm">Priority</label>
                    <select value={priority} name="task-priority" id="task-priority" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" onChange={(e) => setPriority(e.target.value)}>
                        <option value="" disabled>Select an option</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="task-status" className="text-sm">Status</label>
                    <select value={status} name="task-status" id="task-status" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" defaultValue={"pending"} onChange={(e) => setStatus(e.target.value)}>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="task-dueDate" className="text-sm">Due Date</label>
                    <input value={dueDate} name="task-dueDate" id="task-dueDate" type="date" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" onChange={(e) => setDueDate(e.target.value)} />
                </div>
            </section>
            <section className="w-full auto px-3 text-[#F5F2EF] flex flex-col gap-2">
                <label htmlFor="task-status" className="text-sm">Description</label>
                <textarea value={description} name="task-description" id="task-description" className="w-full h-50 p-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9] resize-none" onChange={(e) => setDescription(e.target.value)}></textarea>
            </section>
            <section className="w-full h-auto p-2 flex flex-row gap-4 justify-end items-end">
                <button onClick={() => clearAllField()} type="button" className="text-[#F5F2EF] bg-transparent px-6 py-2  border border-[#494545] rounded-md hover:cursor-pointer hover:bg-[#514E4E]">Clear all</button>
                <button type="submit" disabled={isSaving} className="text-[#F5F2EF] bg-[#70B8D9] px-6 py-2 rounded-md hover:cursor-pointer hover:bg-[#8AC9E5]">
                    {
                        isSaving ? 'Saving...' : 'Create'
                    }
                </button>
            </section>
            { error && <p className="text-[#D5A45F]">{error}</p>}
            { success && <p className="text-[#78A889]">{success}</p>}
        </form>
    )
}