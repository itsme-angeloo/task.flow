const BASE_URL = '/api/tasks';

export async function getAllTask(){
    const res = await fetch(BASE_URL, {
        'method' : "GET"
    });

    if(!res.ok) throw new Error("Failed to load tasks");

    return res.json();
};