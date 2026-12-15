import { useEffect, useState } from 'react';
import { getAllTask } from '../api/taskApi';

export default function TaskTable(){

    const [ tasks, setTasks ] = useState([]);

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error);
    }, []);

    return (
        <table className="w-full h-auto table-fixed border-collapse p-4 text-[#C4BFBB]">
            <thead className="bg-[#454242] rounded-t-xl">
                <tr className="p-2 text-left rounded-t-xl">
                    <th className="w-[5%] p-2">ID</th>
                    <th className="w-[15%] p-2">Title</th>
                    <th className="w-[10%] p-2">Priority</th>
                    <th className="w-[10%] p-2">Status</th>
                    <th className="w-[20%] p-2">Description</th>
                    <th className="w-[10%] p-2">Due Date</th>
                    <th className="w-[10%] p-2 whitespace-nowrap">Date Created</th>
                    <th className="w-[10%] p-2 whitespace-nowrap">Last Updated</th>
                    <th className="w-[10%] p-2">Date Completed</th>
                </tr>
            </thead>
            <tbody className=''>
                {
                    tasks.length === 0 ? (
                        <tr className="text-center border border-[#454242]">
                            <td colSpan={9} className="p-4">No tasks yet.</td>
                        </tr>) :
                    tasks.map((task) => (
                        <tr key={task.id} className="text-left p-2 odd:bg-[#383737] even:bg-[#302E2E] hover:bg-[#70B8D9] hover:text-white">
                            <td className="overflow-hidden p-2">{task.id}</td>
                            <td className="overflow-hidden p-2">{task.title}</td>
                            <td className="overflow-hidden p-2">{task.priority}</td>
                            <td className="text-[#70B8D9] overflow-hidden p-2">{task.status}</td>
                            <td className="overflow-hidden p-2">{task.description}</td>
                            <td className="overflow-hidden p-2">{task.due_date}</td>
                            <td className="overflow-hidden p-2">{task.created_at}</td>
                            <td className="overflow-hidden p-2">{task.updated_at}</td>
                            <td className="overflow-hidden p-2">{task.completed_at}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}