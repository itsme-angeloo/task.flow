import { useEffect, useState } from 'react';
import { getAllTask } from '../api/taskApi';
import { ChevronRight, ChevronLeft, Plus } from 'lucide-react';
import { formatReadableDate } from '../utils/formatDate';
import { capitalizeFirstLetter } from '../utils/capitalizeLetter';

export default function TaskTable({ activePage, onSelectPage, onSelectSubPage }){

    const [ tasks, setTasks ] = useState([]);
    const [ currentPage, setCurrentPage ] = useState(1);
    const itemsPerPage = 10;

    const totalPages = Math.ceil(tasks.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const rTasks = [...tasks].reverse();
    const currentTasks = rTasks.slice(startIndex, startIndex + itemsPerPage);

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error);
    }, []);

    return (
        <div className="w-full h-full flex flex-col gap-4">
            <div className='w-full h-auto flex flex-row justify-between items-center'>
                <input className='w-[20%] px-4 py-2 bg-[var(--input-bg)] text-[var(--input-text)] rounded-md border border-[var(--input-border)] hover:border-[var(--input-border-hover)] focus:border-[var(--input-border-focus)] focus:outline-none' type="text" placeholder='Search tasks'/>
                
                <button className='text-sm font-semibold pl-4 pr-6 py-3 text-[var(--btn-primary-text)] bg-[var(--btn-primary-bg)] text-center align-center flex flex-row justify-center items-center gap-2 rounded-md hover:bg-[var(--btn-primary-hover)]' onClick={() => {onSelectPage('tasks'); onSelectSubPage('create-task') }} type="button">{<Plus className='w-5 h-5' />} Add task</button>
            </div>

            <table className="w-full h-auto text-sm table-fixed border-collapse p-4">
                <thead className="bg-[var(--table-row-bg)] text-[var(--table-header-text)] mb-4">
                    <tr className="text-left rounded-t-xl">
                        <th className="w-[5%] px-4 py-4 rounded-tl-md border border-[var(--border-default)]">ID</th>
                        <th className="w-[15%] px-4 py-4 border border-[var(--border-default)]">Title</th>
                        <th className="w-[10%] px-4 py-4 border border-[var(--border-default)]">Priority</th>
                        <th className="w-[10%] px-4 py-4 border border-[var(--border-default)]">Status</th>
                        <th className="w-[20%] px-4 py-4 border border-[var(--border-default)]">Description</th>
                        <th className="w-[10%] px-4 py-4 border border-[var(--border-default)]">Due Date</th>
                        <th className="w-[10%] px-4 py-4 rounded-tr-md border border-[var(--border-default)]">Date Completed</th>
                        <th className="w-[10%] px-4 py-4 border border-[var(--border-default)]">Date Created</th>
                        <th className="w-[10%] px-4 py-4 border border-[var(--border-default)]">Last Updated</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        tasks.length === 0 ? (
                            <tr className="text-center border border-[#454242]">
                                <td colSpan={9} className="text-[var(--text-muted)] p-4">No tasks yet.</td>
                            </tr>) :
                        currentTasks.map((task) => (
                            <tr key={task.id} className="text-left p-2 odd:bg-[var(--table-row-alt)] even:bg-[var(--table-row-bg)] hover:bg-[var(--table-row-hover)] hover:text-white">
                                <td className="px-4 py-4 text-[var(--table-row-text)] border border-[var(--table-divider)]">{task.id}</td>
                                <td className="px-4 py-4 text-[var(--table-row-text)] border border-[var(--table-divider)] truncate">{task.title}</td>
                                <td className="px-4 py-4 text-[var(--table-row-text)] border border-[var(--table-divider)]">{capitalizeFirstLetter(task.priority)}</td>
                                <td className="px-4 py-4 text-[#70B8D9] border border-[var(--table-divider)]">{capitalizeFirstLetter(task.status)}</td>
                                <td className={`px-4 py-4 text-[var(--table-row-text-secondary)] border border-[var(--table-divider)] truncate ${task.description === '' ? `italic text-[var(--text-muted)]` : `not-italic`}`}>{task.description === '' ? `No description` : task.description}</td>
                                <td className={`px-4 py-4 text-[var(--table-row-text-secondary)] border border-[var(--table-divider)] ${task.due_date === 'null' ? `italic` : `not-italic`}`}>{task.due_date === 'null' ? 'Not set' : formatReadableDate(task.due_date)}</td>
                                <td className={`px-4 py-4 text-[var(--table-row-text-muted)] border border-[var(--table-divider)] truncate ${task.completed_at === null ? `italic` : `not-italic`}`}>{task.completed_at === null ? `Not completed` : formatReadableDate(task.completed_at)}</td>
                                <td className="px-4 py-4 text-[var(--table-row-text-muted)] border border-[var(--table-divider)] truncate">{formatReadableDate(task.created_at)}</td>
                                <td className="px-4 py-4 text-[var(--table-row-text-muted)] border border-[var(--table-divider)] truncate">{formatReadableDate(task.updated_at)}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

            {/* Pagination */}
            <div className='w-full h-auto p-2 flex flex-row justify-end items-center gap-4 text-[#C4BFBB]'>
                <button onClick={() => setCurrentPage((prev) => prev - 1)} disabled={currentPage === 1} className={`text-sm text-[var(--btn-primary-text)]  px-6 py-2 rounded-md hover:cursor-pointer ${currentPage === 1 ? `bg-[var(--btn-secondary-bg)] hover:bg-[var(--btn-secondary-hover)]` : `bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)]`}`}>{<ChevronLeft />}</button>
                <span className='text-sm'> Page {currentPage} of {totalPages} </span>
                <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage === totalPages || currentPage !== 0} className={`text-sm text-[var(--btn-primary-text)] px-6 py-2 rounded-md hover:cursor-pointer ${(currentPage === totalPages || currentPage !== 0) ? `bg-[var(--btn-secondary-bg)] hover:bg-[var(--btn-secondary-hover)]` : `bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)]`}`}>{<ChevronRight />}</button>
            </div>
        </div>
    )
}