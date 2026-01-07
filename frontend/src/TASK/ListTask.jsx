
function ListTask({ className, tasks, onEdit, onDelete }) {
    const Headers = ["Task", "Status", "User", "Actions"];

    return (
        <div className={`w-full ${className}`}>
            <table className="table-auto w-full border-collapse border border-gray-400 text-black">
                <thead>
                    <tr>
                        {Headers.map(header => (
                            <th key={header} className="border border-gray-400 px-1 py-1">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {tasks.map(task => (
                        <tr key={task.id} className="text-center border border-gray-400">
                            <td>{task.title}</td>
                            <td>{task.isDone ? "Done" : "Pending"}</td>
                            <td>{task.userEmail}</td>
                            <td className="hidden">{task.userId}</td>
                            <td className="flex items-center justify-center gap-2 py-1">
                                <button
                                    className="text-white"
                                    onClick={() => onEdit(task)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="text-white"
                                    onClick={() => {
                                        if (window.confirm("Are you sure you want to delete this task?")) {
                                            onDelete(task.id);
                                        }
                                    }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListTask;
