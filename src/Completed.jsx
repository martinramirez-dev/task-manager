import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useState } from 'react';
import { addTask, toggleTask, removeTask, editTask } from "./tasksSlice";
import Task from "./Task";

function Completed() {
    const tasks = useSelector(state => state.taskList.tasks);
    const completedTasks = tasks.filter(t => t.completed === true);
    const dispatch = useDispatch();

    const [error, setError] = useState(null);
    const [load, setLoading] = useState(true);

    useEffect(() => {
        const loadTasksFromStorage = () => {
          const saved = localStorage.getItem('tasks');
          if (saved) {
            try {
              const parsed = JSON.parse(saved);
              dispatch(addTask(parsed));
            } catch (err) {
              console.error('LocalStorage corrupto', err);
              fetchFromAPI();
              return;
            }
            setLoading(false);
            return;
          }
          fetchFromAPI();
        };
    
        const fetchFromAPI = async () => {
          setLoading(true);
          setError(null);
          try {
            const res = await fetch('https://jsonplaceholder.typicode.com/todos?userId=1');
            if (!res.ok) throw new Error('Error API');
            const data = await res.json();
            dispatch(addTask(data));
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        };
    
        loadTasksFromStorage();
      }, [dispatch]);
    
      useEffect(() => {
        if (tasks.length > 0) {
          localStorage.setItem('tasks', JSON.stringify(tasks));
        }
    }, [tasks]);

    const handleToggle = useCallback((taskId) => {
        dispatch(toggleTask(taskId));
    }, [dispatch]);

    const handleRemove = useCallback((taskId) => {
        dispatch(removeTask(taskId))
    }, [dispatch]);

    const handleEdit = useCallback((taskId, newName) => {
        dispatch(editTask({ id: taskId, title: newName }));
    }, [dispatch]);

    if(load) return <p style={{ color: 'green' }}>Cargando...</p>
    if(error) return <p style={{ color: 'red' }}>{error}</p>
    
    return (
        <main className="bg-gradient-to-r from-white to-blue-200 py-24 flex flex-col justify-center items-center">
          <div className="bg-white px-6 py-6 rounded-sm shadow-xl text-gray-600">
            <h1 className="text-gray-600 font-bold mb-6 text-xl text-center">Completed</h1>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-300 hidden sm:block">
                  <thead>
                      <tr>
                          <th className="bg-blue-100 p-4">Task</th>
                          <th className="bg-blue-100 p-4">Edit</th>
                          <th className="bg-blue-100 p-4">Completed</th>
                          <th className="bg-blue-100 p-4">Remove</th>
                      </tr>
                  </thead>
                  <tbody>
                      {completedTasks.map(t => (
                        <Task 
                              key={t.id} 
                              task={t} 
                              toggle={handleToggle} 
                              remove={handleRemove}
                              editT={handleEdit}
                          />
                      ))}
                  </tbody>
              </table>

              <ul className="block sm:hidden">
                {completedTasks.map(t => (
                  <Task 
                        key={t.id} 
                        task={t} 
                        toggle={handleToggle} 
                        remove={handleRemove}
                        editT={handleEdit}
                    />
                ))}
              </ul>
            </div>
          </div>
        </main>
    );
}

export default Completed;