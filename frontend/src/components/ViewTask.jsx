import {useState, useEffect } from 'react';
import {getTask} from '../api/taskApi'

export default function ViewTask({ viewTaskId, viewTask }){
    if (!viewTask) {
        return <p>Loading task...</p>;
    }

    return (
        <form className='w-full h-full text-[#F5F2EF] flex flex-col gap-4'>
            <h1 className="text-[#F5F2EF] text-[30px] font-bold">View Task</h1>
            <div className='w-full h-auto p-4 grid grid-cols-4 gap-4'>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="id" className="text-sm">ID</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.id}/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="title" className="text-sm">Title</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.title}/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="priority" className="text-sm">Priority</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.priority}/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="status" className="text-sm">Status</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.status}/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="completed_at" className="text-sm">Date Completed</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.completed_at === null ? '' : viewTask.completed_at}/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="created_at" className="text-sm">Date Created</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.created_at}/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="updated_at" className="text-sm">Date Updated</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.updated_at}/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="due_date" className="text-sm">Due Date</label>
                    <input type="text" className="w-full h-10 px-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9]" disabled value={viewTask.due_date == 'null' ? '' : viewTask.due_date}/>
                </div>
            </div>
            <div className='flex flex-col gap-2 p-4'>
                <label htmlFor="description" className="text-sm">Description</label>
                <textarea name="description" id="description" className="w-full h-50 p-3 bg-[#302E2E] text-[#F5F2EF] border border-[#494545] rounded-md hover:border-[#66615F] focus:border-[#70B8D9] resize-none" disabled value={viewTask.description}></textarea>
            </div>
        </form>
    )
    
}
