
function ListUser({ className, users, onEdit, onDelete }) {
    const Headers = ["Email", "Actions"];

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
                    {users.map(user => (
                        <tr key={user.id} className="text-center border border-gray-400">
                            <td>{user.email}</td>
                            <td className="hidden">{user.passwordHash}</td>
                            <td className="flex items-center justify-center gap-2 py-1">
                                <button
                                    className="text-white"
                                    onClick={() => onEdit(user)}>
                                    Edit
                                </button>
                                <button
                                    className="text-white"
                                    onClick={() => {
                                        if (window.confirm("Are you sure you want to delete this user?")) {
                                            onDelete(user.id);
                                        }
                                    }}>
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

export default ListUser;