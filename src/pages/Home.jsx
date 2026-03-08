import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const Home = () => {
  const { tasks } = useContext(TaskContext);

  return (
    <div className="home-container">
      <h1 className="home-title">Minhas Tarefas</h1>
      <Link to="/add-task" className="add-button-link">
        <button className="add-button">Adicionar Tarefa</button>
      </Link>
      <hr className="divider" />
      
      {tasks.length === 0 ? (
        <p className="empty-message">Nenhuma tarefa cadastrada ainda. Que tal adicionar uma?</p>
      ) : (
        <ul className="tasks-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className="task-text">{task.text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
export default Home;