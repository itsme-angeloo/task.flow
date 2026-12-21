export default function ConfirmAction({type, onConfirm, isModalOpen}){

    const createTitle = 'Create this task?';
    const createTask = 'Are you sure you want to create this task?'
    const editTitle = 'Save changes?';
    const editTask = 'Are you sure you want to save this changes?'
    const deleteTitle = 'Delete this task?';
    const deleteTask = 'Are you sure you want to delete this task?'
    return (
        <div className='w-screen h-screen absolute bg-[var(--bg-confirm-modal)] top-0 left-0 flex flex-row justify-center items-center'>
            <div className='w-auto h-auto bg-[var(--bg-card)] border border-[var(--border-default)] rounded-md p-8 flex flex-col gap-7'>
                <div className="w-full flex flex-col gap-2">
                    <h1 className="text-xl font-semibold text-[var(--text-primary)] text-center">
                        {type === 'create-task' ? createTitle : ''}
                        {type === 'save-edit' ? editTitle : ''}
                        {type === 'delete-task' ? deleteTitle : ''}
                    </h1>
                    <p className="text-[var(--text-primary)] text-center">
                        {type === 'create-task' ? createTask : ''}
                        {type === 'save-edit' ? editTask : ''}
                        {type === 'delete-task' ? deleteTask : ''}
                    </p>  
                </div>
                
                <div className="w-full h-auto flex flex-row justify-center items-center gap-4">
                    <button onClick={() => {onConfirm(false); isModalOpen(false)}} className='text-[var(--btn-primary-text)] bg-[var(--btn-secondary-bg)] px-6 py-2 rounded-sm hover:cursor-pointer hover:bg-[var(--btn-secondary-hover)]' type='button'>Cancel</button>
                    <button onClick={() => {onConfirm(true); isModalOpen(false)}} className={`text-[var(--btn-primary-text)] px-6 py-2 rounded-sm hover:cursor-pointer  ${type === 'delete-task' ? `bg-[var(--btn-danger-bg)] hover:bg-[var(--btn-danger-hover)]` : `bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)]`}`} type="button">
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    )
}