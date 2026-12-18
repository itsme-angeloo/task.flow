import {useState, useEffect } from 'react';
import {getTask} from '../api/taskApi'

export default function ViewTask({ viewTaskId, viewTask }){
    //const task = JSON.stringify(viewTask);
    if (!viewTask) {
        return <p>Loading task...</p>;
    }

    return (
        <div className='w-full h-full border border-white'>
            <h1>{viewTask.title}</h1>
            <h1>{viewTask.description}</h1>
            <h1>{viewTask.id}</h1>
            <h1>{viewTask.created_at}</h1>
            <h1>{viewTask.updated_at}</h1>
            <h1>{viewTask.due_date}</h1>
            <h1>{viewTask.completed_at}</h1>
            <h1>{viewTask.priority}</h1>
            <h1>{viewTask.status}</h1>

        </div>
    )
    
}