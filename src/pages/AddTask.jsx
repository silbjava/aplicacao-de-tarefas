import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const AddTask = () => {
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('O título é obrigatório.');
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      text: title.trim(),
      completed: false,
    };

    addTask(newTask);
    navigate('/');
  };

  return (
    <div className="page">
      <header className="page-header">
        <Link to="/" className="back-btn">← Voltar</Link>
        <h1 className="page-title">Nova Tarefa</h1>
      </header>

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Título *</label>
          <input
            id="title"
            type="text"
            placeholder="O que precisa ser feito?"
            value={title}
            onChange={e => { setTitle(e.target.value); setError(''); }}
            autoFocus
          />
          {error && <span className="form-error">{error}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-full">
          Salvar Tarefa
        </button>
      </form>
    </div>
  );
};

export default AddTask;