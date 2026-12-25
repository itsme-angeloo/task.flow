import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { registerUser } from '../api/authApi';

export default function RegistrationPage(){
    const navigate = useNavigate();
    const [ name, setName ] = useState('');
    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ confirmPassword, setConfirmPassword ] = useState('');
    const [ isCreating, setIsCreating ] = useState(false);
    const [ mismatchError, setMismatchError ] = useState('');

    async function handleRegister(e){
        e.preventDefault();
        setMismatchError('');
        setIsCreating(true);
        if(password !== confirmPassword){
            setMismatchError('Passwords do not match. Please re-enter them to continue.')
            return
        }
        try{
            const register = registerUser({name, email, password});
        }catch(err){
            console.log(err.message);
        }finally{
            setMismatchError('');
            setIsCreating(false);
            navigate('/login');
        }
        
    }

    return (
        <div className="w-screen h-screen bg-[var(--bg-main)] flex flex-col justify-center items-center">
            <form onSubmit={handleRegister} className="w-[25%] h-auto bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] rounded-lg px-4 py-6 flex flex-col justify-center items-center gap-6">
                <div className="w-full h-auto flex flex-col gap-2">
                    <label htmlFor="name">Name</label>
                    <input type="name" name="name" id="Name" className="w-full px-4 py-2 bg-[var(--input-bg)] hover:border hover:border-[var(--input-border-hover)]  focus:border-[var(--input-border-focus)] focus:outline-none rounded-md" placeholder="Enter name here..." required onChange={(e) => setName(e.target.value)}/>
                </div>
                <div className="w-full h-auto flex flex-col gap-2">
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" className="w-full px-4 py-2 bg-[var(--input-bg)] hover:border hover:border-[var(--input-border-hover)]  focus:border-[var(--input-border-focus)] focus:outline-none rounded-md" placeholder="Enter email here..." required onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <div className="w-full h-auto flex flex-col gap-2">
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" className="w-full px-4 py-2 bg-[var(--input-bg)] hover:border hover:border-[var(--input-border-hover)]  focus:border-[var(--input-border-focus)] focus:outline-none rounded-md" placeholder="Enter password here..." required onChange={(e) => setPassword(e.target.value)}/>
                </div>

                <div className="w-full h-auto flex flex-col gap-2">
                    <label htmlFor="confirm-password">Confirm Password</label>
                    <input type="password" name="confirm-password" id="confirm-password" className="w-full px-4 py-2 bg-[var(--input-bg)] hover:border hover:border-[var(--input-border-hover)]  focus:border-[var(--input-border-focus)] focus:outline-none rounded-md" placeholder="Enter password here..." required onChange={(e) => setConfirmPassword(e.target.value)}/>
                </div>

                { mismatchError !== '' && <p className='text-sm text-[var(--status-warning)]'>{mismatchError}</p>}

                <button type="submit" className="w-full bg-[var(--btn-primary-bg)] rounded-md p-2 text-center font-semibold hover:cursor-pointer">Sign up</button>

                <p className=" w-full text-center">Already have an account? <Link to="/login" className="text-[var(--btn-primary-bg)] hover:cursor-pointer underline">Log In</Link></p>
            </form>
        </div>
    )
}