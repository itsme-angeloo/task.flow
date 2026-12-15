import { CheckSquare } from "lucide-react";

export default function IconRail({ activePage, onSelectPage }){
    return (
        <aside className="w-[6%] max-h-full bg-[] p-4 flex flex-col items-center gap-3">
            <button onClick={ () => onSelectPage('dashboard') } type="button" aria-label="Tasks" className={`hover:cursor-pointer p-4 flex flex-row justify-items-center items-center rounded-xl ${activePage === 'dashboard' ? 'bg-[#70B8D9]' : 'bg-[#383737]'}`}>
                <h1 className="w-5 h-5 text-[#F5F2EF]">D</h1>
            </button>

            <button onClick={ () => onSelectPage('tasks')} type="button" aria-label="Tasks" className={`hover:cursor-pointer p-4 flex flex-row justify-items-center items-center rounded-xl ${activePage === 'tasks' ? 'bg-[#70B8D9]' : 'bg-[#383737]'} `}>
                <CheckSquare className="w-5 h-5 text-[#F5F2EF]" />
            </button>

            <button type="button" aria-label="Tasks" className="hover:cursor-pointer p-4 bg-[#383737] flex flex-row justify-items-center items-center rounded-xl">
                <h1 className="w-5 h-5 text-[#F5F2EF]">P</h1>
            </button>
        </aside>
    )
}