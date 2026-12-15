import TaskTable from '../components/TaskTable';

export default function Dashboard(){
    return(
        <div className="w-[94%] h-screen pt-4 pr-4 pb-4">
            <main className="w-full h-full bg-[#383737] p-6 rounded-xl flex flex-col gap-4">
                <header>
                    <h1 className="text-[#F5F2EF] text-[30px] font-bold">Dashboard</h1>
                </header>
                <TaskTable />
            </main>
        </div>
    )
}