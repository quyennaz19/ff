import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import BoardDetail from '../components/BoardDetail';
import './Dashboard.css';
function Dashboard() {
  const [boards, setBoards] = useState<any[]>([]); // Mảng any
  const [selectedBoard, setSelectedBoard] = useState<any>(null); // Object any
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const res = await api.get('/boards');
        setBoards(res.data);
        if (res.data.length > 0) setSelectedBoard(res.data[0]);
      } catch (err: any) {
        if(err.response?.status === 401) navigate('/login');
      }
    };
    fetchBoards();
  }, [navigate]);

  const handleCreateBoard = async (title: string) => { // title là string
    try {
      const res = await api.post('/boards', { title });
      const newBoard = res.data;
      setBoards([newBoard, ...boards]);
      setSelectedBoard(newBoard);
    } catch (err) {
      alert("Lỗi tạo Board");
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        boards={boards} 
        selectedBoardId={selectedBoard?.id} 
        onSelectBoard={setSelectedBoard} 
        onCreateBoard={handleCreateBoard}
      />
      {selectedBoard ? <BoardDetail board={selectedBoard} /> : <div className="main-content">Select a board</div>}
    </div>
  );
}

export default Dashboard;