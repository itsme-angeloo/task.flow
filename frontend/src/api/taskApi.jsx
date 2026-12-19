const BASE_URL = '/api/tasks';

export async function getAllTask(){
    try{
        const res = await fetch(BASE_URL, {
            'method' : "GET"
        });

        if(!res.ok) throw new Error('Failed to load tasks');

        return res.json();
    }catch(err){
        console.log(err.message)
    }
};

export async function createTask(taskData){
    try{
        const res = await fetch(BASE_URL, {
            'method' : 'POST',
            'headers' : {'Content-Type':  'application/json'},
            'body' : JSON.stringify(taskData)
        });

        const data = await res.json();

        if(!res.ok) throw new Error(data.error || 'Failed to create task');

        return data;

    }catch(err){
        console.log(err.message)
    }

}

export async function getTask(taskId){
    try{
        const res = await fetch(`${BASE_URL}/${taskId}`, {
            method: 'GET'
        })

        if(!res.ok) throw new Error(`Failed to load task`)

        return res.json();
    }catch(err){
        console.log(err.message);
    }    
}

export async function deleteTask(taskId){
    try{    
        const res = await fetch(`${BASE_URL}/${taskId}`, {
            method: 'DELETE'
        })

        if(!res.ok) throw new Error(`Delete task failed (${res.status})`)
        
        return true;
    }catch(err){
        console.log(err.message);
        return false;
    }
}

export async function updateTask(id, taskData){
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: 'PATCH',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(taskData)
    })

    const data = await res.json().catch(() => ({}));

    if(!res.ok) throw new Error(data?.error || `Failed to update task(${res.status})`);

    return data;

}