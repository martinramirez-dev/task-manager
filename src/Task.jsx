import React, { useState } from 'react';

const Task = React.memo(function Task({ task, toggle, remove, editT }) {
    const [editId, setEditId] = useState(null);
    const [newTask, setNewTask] = useState('');
    
    const startEdit = (id, task) => {
        setEditId(id);
        setNewTask(task);
    }
    
    const saveEdit = () => {
        if(!newTask.trim()) return;
        editT(editId, newTask);
        setEditId(null);
        setNewTask('');
    }

    return ( 
        <tr className='odd:bg-white even:bg-blue-100'>
            {task.id === editId ? (
                <>
                    <td className="p-3">
                        <input 
                            type='text' 
                            value={newTask} 
                            onChange={(e) => setNewTask(e.target.value)}
                            className='w-full border border-gray-300 py-1 px-2 focus:outline-gray-600'
                        />
                    </td>
                    <td className="p-3">
                        <button onClick={saveEdit} className='border px-4 py-1 rounded-sm hover:bg-gray-600 hover:text-gray-100 hover:border-gray-600 transition duration-200 cursor-pointer'>Save</button>
                    </td>
                </>
            ) : (
                <>
                    <td className="p-3">
                        <span className='text-gray-800' style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? 'gray' : '' }}>{task.title}</span>
                    </td>
                    <td className="p-3">
                        <button onClick={() => startEdit(task.id, task.title)} className='border px-4 py-1 rounded-sm hover:bg-gray-600 hover:text-gray-100 hover:border-gray-600 transition duration-200 cursor-pointer'>Edit</button>
                    </td>
                </>
            )}
            <td className="p-3">
                <input type='checkbox' checked={task.completed} onChange={() => toggle(task.id)} className='w-4 h-4 accent-green-600' />
            </td>
            <td className="p-3">
                <button onClick={() => remove(task.id)} className='px-4 py-1 rounded-sm text-white bg-red-400 hover:bg-red-500 transition duration-200 cursor-pointer'>-</button>
            </td>
            
        </tr>
    );
});

export default Task;