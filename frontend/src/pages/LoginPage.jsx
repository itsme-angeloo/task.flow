import { Link } from 'react-router-dom';
export default function LoginPage(){
    return (
        <div className="w-screen h-screen bg-[var(--bg-main)] flex flex-col justify-center items-center">
            <form className="w-[25%] h-auto bg-[var(--bg-secondary)] text-sm text-[var(--text-primary)] rounded-lg px-4 py-6 flex flex-col justify-center items-center gap-6">
                <div className="w-full h-auto flex flex-col gap-2">
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" className="w-full px-4 py-2 bg-[var(--input-bg)] hover:border hover:border-[var(--input-border-hover)]  focus:border-[var(--input-border-focus)] focus:outline-none rounded-md" placeholder="Enter email here..." required/>
                </div>
                <div className="w-full h-auto flex flex-col gap-2">
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" className="w-full px-4 py-2 bg-[var(--input-bg)] hover:border hover:border-[var(--input-border-hover)]  focus:border-[var(--input-border-focus)] focus:outline-none rounded-md" placeholder="Enter password here..." required/>
                </div>

                <button type="submit" className="w-full bg-[var(--btn-primary-bg)] rounded-md p-2 text-center font-semibold hover:cursor-pointer">Log In</button>

                <p className=" w-full text-center">Don't have an account? <Link to="/register" className="text-[var(--btn-primary-bg)] hover:cursor-pointer underline">Sign-up</Link></p>
            </form>
        </div>
    )
}