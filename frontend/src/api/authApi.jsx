const BASE_URL = '/api/auth';

export async function registerUser(userData){
    try{
        const res = await fetch(`${BASE_URL}/register`,{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(userData)
        })

        const data = await res.json();

        if(!data) throw new Error(data.error || 'Failed to sign up');

        return data;
    }catch(err){
        console.log(err.message);
    }
}
