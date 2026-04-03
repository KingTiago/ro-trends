import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { Button, Form, ListGroup, Container, Card } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  // 1. Memória da App (Estado)
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('minhas_tarefas');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  // 2. Guardar automaticamente no browser
  useEffect(() => {
    localStorage.setItem('minhas_tarefas', JSON.stringify(tasks));
  }, [tasks]);

  // 3. Funções de ação
  const addTask = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input }]);
      setInput('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <Container className="py-5 text-center">
      <div className="mb-4">
        <img src="/vite.svg" className="logo" alt="Vite logo" style={{ height: '50px' }} />
        <img src={reactLogo} className="logo react" alt="React logo" style={{ height: '50px' }} />
      </div>
      
      <Card className="shadow mx-auto" style={{ maxWidth: '500px' }}>
        <Card.Body>
          <Card.Title className="mb-4">Minha Lista de Tarefas 🚀</Card.Title>
          
          {/* Formulário para Adicionar */}
          <Form onSubmit={addTask} className="d-flex gap-2 mb-4">
            <Form.Control 
              type="text" 
              placeholder="O que vais fazer hoje?" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button variant="primary" type="submit">Add</Button>
          </Form>

          {/* Lista de Tarefas */}
          <ListGroup variant="flush" className="text-start">
            {tasks.map((task) => (
              <ListGroup.Item key={task.id} className="d-flex justify-content-between align-items-center">
                {task.text}
                <Button variant="outline-danger" size="sm" onClick={() => deleteTask(task.id)}>
                  Eliminar
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>

          {tasks.length === 0 && (
            <p className="text-muted mt-3">Nada por aqui ainda...</p>
          )}
        </Card.Body>
      </Card>
    </Container>
  )
}

export default App