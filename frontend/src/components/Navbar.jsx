import { useEffect, useState } from 'react';

export default function Navbar({ activeTaskPage, onSelectPage }){
    return (
        <div className="w-[20%] h-full bg-[#383737] p-4 rounded-xl">
            <button onClick={() => onSelectPage('create-task')} type="button" className="w-full h-auto p-2 bg-[#232222] text-sm text-[#F5F2EF] font-semibold rounded-md hover:cursor-pointer">+ Create New Task</button>
        </div>
    )
}