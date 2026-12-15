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