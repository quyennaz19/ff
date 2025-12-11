import { useEffect, useState } from 'react';
import api from '../services/api';

// Props board nhận vào là any
function BoardDetail({ board }: any) {
  const [tasks, setTasks] = useState<any[]>([]); // Khai báo mảng chứa any
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    const fetchBoardDetails = async () => {
      try {
        const res = await api.get(`/boards/${board.id}`);
        setTasks(res.data.tasks || []); 
      } catch (err) {
        console.error("Lỗi tải tasks", err);
      }
    };
    if (board?.id) fetchBoardDetails();
  }, [board.id]);

  const handleCreateTask = async () => {
    if (!newTaskTitle.trim()) return;
    try {
      const res = await api.post('/tasks', { 
        title: newTaskTitle, 
        boardId: board.id 
      });
      setTasks([...tasks, res.data]); 
      setNewTaskTitle('');
    } catch (err) {
      alert("Lỗi tạo task");
    }
  };

  const toggleStatus = async (task: any) => { // task là any
    const newStatus = task.status === 'Todo' ? 'Done' : 'Todo';
    try {
      await api.patch(`/tasks/${task.id}`, { status: newStatus });
      setTasks(tasks.map((t: any) => t.id === task.id ? { ...t, status: newStatus } : t));
    } catch (err) {
      alert("Lỗi update");
    }
  };

  return (
    <div className="main-content">
      <div className="header">{board.title}</div>
      <div className="page-content">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
          <input 
            style={{ width: '300px' }}
            value={newTaskTitle} 
            onChange={(e) => setNewTaskTitle(e.target.value)} 
            placeholder="Nhập tên task..." 
            onKeyDown={(e) => e.key === 'Enter' && handleCreateTask()}
          />
          <button onClick={handleCreateTask}>Add</button>
        </div>

        {tasks.length === 0 ? <p>Trống.</p> : (
          tasks.map((task: any) => (
            <div key={task.id} className={`task-item ${task.status === 'Done' ? 'task-done' : ''}`}>
              <span>{task.title}</span>
              <button 
                style={{ background: task.status === 'Todo' ? '#ff9900' : '#00c875', fontSize: '0.8rem' }}
                onClick={() => toggleStatus(task)}
              >
                {task.status}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BoardDetail;