import { useState } from 'react';

// Dùng ({...}: any) để bỏ qua kiểm tra type cho props
function Sidebar({ boards, selectedBoardId, onSelectBoard, onCreateBoard }: any) {
  const [newTitle, setNewTitle] = useState('');

  const handleCreate = () => {
    if (newTitle.trim()) {
      onCreateBoard(newTitle);
      setNewTitle('');
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">Workspaces</div>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '5px' }}>
        <input 
          style={{ flex: 1, width: '100%' }}
          placeholder="+ New Board" 
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
        />
      </div>

      <div style={{ overflowY: 'auto' }}>
        {boards.map((board: any) => ( // Thêm : any cho biến board
          <div 
            key={board.id} 
            className={`board-item ${selectedBoardId === board.id ? 'active' : ''}`}
            onClick={() => onSelectBoard(board)}
          >
            # {board.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;