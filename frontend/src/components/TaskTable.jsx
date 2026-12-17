import { useEffect, useState } from 'react';
import { getAllTask } from '../api/taskApi';

export default function TaskTable(){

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
        <div className="w-full h-full overflow-scroll">
            <table className="w-full h-auto table-fixed border-collapse p-4 text-[#C4BFBB]">
                <thead className="bg-[#454242] rounded-t-xl">
                    <tr className="p-2 text-left rounded-t-xl">
                        <th className="w-[5%] p-2">ID</th>
                        <th className="w-[15%] p-2">Title</th>
                        <th className="w-[10%] p-2">Priority</th>
                        <th className="w-[10%] p-2">Status</th>
                        <th className="w-[20%] p-2">Description</th>
                        <th className="w-[10%] p-2">Due Date</th>
                        <th className="w-[10%] p-2">Date Created</th>
                        <th className="w-[10%] p-2">Last Updated</th>
                        <th className="w-[10%] p-2">Date Completed</th>
                    </tr>
                </thead>
                <tbody className=''>
                    {
                        tasks.length === 0 ? (
                            <tr className="text-center border border-[#454242]">
                                <td colSpan={9} className="p-4">No tasks yet.</td>
                            </tr>) :
                        currentTasks.map((task) => (
                            <tr key={task.id} className="text-left p-2 odd:bg-[#383737] even:bg-[#302E2E] hover:bg-[#70B8D9] hover:text-white">
                                <td className="h-13 px-2">{task.id}</td>
                                <td className="h-13 px-2 truncate">{task.title}</td>
                                <td className="h-13 px-2">{task.priority}</td>
                                <td className="text-[#70B8D9] h-13 px-2">{task.status}</td>
                                <td className="h-13 px-2 truncate">{task.description}</td>
                                <td className="h-13 px-2">{task.due_date === 'null' ? 'Not set' : task.due_date}</td>
                                <td className="h-13 px-2 truncate">{task.created_at}</td>
                                <td className="h-13 px-2 truncate">{task.updated_at}</td>
                                <td className="h-13 px-2 truncate">{task.completed_at}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

            {/* Pagination */}
            <div className='w-full h-auto p-2 flex flex-row justify-end items-center gap-4 text-[#C4BFBB]'>
                <button onClick={() => setCurrentPage((prev) => prev - 1)} disabled={currentPage === 1} className={`text-white px-6 py-2 rounded-md hover:cursor-pointer ${currentPage === 1 ? `bg-transparent hover:bg-[#514E4E]` : `bg-[#70B8D9] hover:bg-[#8AC9E5]`}`}>Prev</button>
                <span> Page {currentPage} of {totalPages} </span>
                <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage === totalPages} className={`text-white px-6 py-2 rounded-md hover:cursor-pointer ${currentPage === totalPages ? `bg-transparent hover:bg-[#514E4E]` : `bg-[#70B8D9] hover:bg-[#8AC9E5]`}`}>Next</button>
            </div>
        </div>
    )
}