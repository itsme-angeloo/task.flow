import { useEffect, useState } from 'react';
import { getAllTask } from '../api/taskApi';

export default function TaskTable(){

    const [ tasks, setTasks ] = useState([]);

    useEffect(() => {
        getAllTask().then(setTasks).catch(console.error);
    }, []);

    /*const taskss = [
        {
            "id": 1,
            "title": "Finish API validation",
            "description": "Test POST endpoint with curl Test POST endpoint with curlTest POST endpoint with curl Test POST endpoint with curl",
            "priority": "high",
            "status": "pending",
            "due_date": "2026-12-20",
            "completed_at": null,
            "created_at": "2026-12-14 03:39:31",
            "updated_at": "2026-12-14 03:39:31"
        },
        {
            "id": 2,
            "title": "Finish API validation 2",
            "description": "Test POST endpoint with curl",
            "priority": "high",
            "status": "pending",
            "due_date": "2026-12-20",
            "completed_at": null,
            "created_at": "2026-12-14 03:49:06",
            "updated_at": "2026-12-14 03:49:06"
        }
    ];*/

    return (
        <table className="w-full h-auto border-collapse p-4 text-[#C4BFBB] border border-[#454242]">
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
            <tbody>
                {
                    tasks.length === 0 ? (
                        <tr className="text-left p-2 border border-[#454242]">
                            <td>No tasks yet.</td>
                        </tr>) :
                    tasks.map((task) => (
                        <tr key={task.id} className="text-left p-2 border border-[#454242]">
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