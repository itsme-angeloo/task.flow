import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx'

export default function TaskPage(){
    return (
        <div className="w-[94%] h-screen pt-4 pr-4 pb-4 flex flex-row gap-4">
            <Navbar />
            <main className="w-[80%] h-full bg-[#383737] rounded-xl">

            </main>
        </div>
    )
}