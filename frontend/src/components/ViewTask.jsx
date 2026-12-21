import {useState, useEffect } from 'react';
import {getTask} from '../api/taskApi'
import {formatReadableDate} from '../utils/formatDate.jsx'
import { capitalizeFirstLetter } from '../utils/capitalizeLetter.jsx';

export default function ViewTask({ viewTaskId, viewTask }){
    if (!viewTask) {
        return <p>Loading task...</p>;
    }

    return (
        <form className='w-full h-full text-[#F5F2EF] flex flex-col gap-4'>
            <h1 className="text-[#F5F2EF] text-[30px] font-bold px-3">View Task</h1>
            <div className='w-full h-auto text-sm px-3 py-4 grid grid-cols-4 gap-4'>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="id" className="text-sm text-[var(--text-secondary)]">ID</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] rounded-md" disabled value={viewTask.id}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="title" className="text-sm text-[var(--text-secondary)]">Title</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] rounded-md" disabled value={viewTask.title}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="priority" className="text-sm text-[var(--text-secondary)]">Priority</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] rounded-md" disabled value={capitalizeFirstLetter(viewTask.priority)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="status" className="text-sm text-[var(--text-secondary)]">Status</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] rounded-md" disabled value={capitalizeFirstLetter(viewTask.status)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="due_date" className="text-sm text-[var(--text-secondary)]">Due Date</label>
                    <input type="text" className={`w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)]  rounded-md ${viewTask.due_date === 'null' ? `italic text-[var(--text-muted)]` : `not-italic`}`} disabled value={viewTask.due_date == 'null' ? 'No due date set' : formatReadableDate(viewTask.due_date)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="completed_at" className="text-sm text-[var(--text-secondary)]">Date Completed</label>
                    <input type="text" className={`w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)]  rounded-md ${viewTask.completed_at === null ? 'italic text-[var(--text-muted)]' : 'not-italic'}`} disabled value={viewTask.completed_at === null ? 'Not completed' : formatReadableDate(viewTask.completed_at)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="created_at" className="text-sm text-[var(--text-secondary)]">Date Created</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] rounded-md" disabled value={formatReadableDate(viewTask.created_at)}/>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="updated_at" className="text-sm text-[var(--text-secondary)]">Date Updated</label>
                    <input type="text" className="w-full h-10 px-3 bg-[var(--input-bg)] text-[var(--text-primary)] rounded-md" disabled value={formatReadableDate(viewTask.updated_at)}/>
                </div>
            </div>
            <div className='flex flex-col gap-1 p-4 text-sm'>
                <label htmlFor="description" className="text-sm text-[var(--text-secondary)]">Description</label>
                <textarea name="description" id="description" className={`w-full h-50 p-3 bg-[var(--input-bg)] text-[var(--text-primary)] rounded-md resize-none ${viewTask.description === '' ? `italic text-[var(--text-muted)]` : `not-italic`}`} disabled value={viewTask.description === '' ? `No description set` : viewTask.description}></textarea>
            </div>
        </form>
    )
    
}
