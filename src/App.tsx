import { useState } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Học React cơ bản", completed: false },
    { id: 2, text: "Xây dựng To-Do List", completed: true },
    { id: 3, text: "Áp dụng Props & State", completed: false },
    { id: 4, text: "Tạo Component tái sử dụng", completed: false },
    { id: 5, text: "Xử lý sự kiện trong React", completed: true },
  ]);

  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleToggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleEditTodo = (id: number, newText: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-3xl mx-auto px-4">
        <Header />
        
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
          <TodoForm onAddTodo={handleAddTodo} />
          <TodoList 
            todos={todos}
            onDeleteTodo={handleDeleteTodo}
            onToggleTodo={handleToggleTodo}
            onEditTodo={handleEditTodo}
          />
        </div>
        
        <div className="flex sm:flex-row gap-4">
          <div className="stats-card flex-1">
            <div className="flex items-center gap-3">
              <div className="stats-icon">📊</div>
              <div>
                <h3 className="stats-number">{todos.length}</h3>
                <p className="stats-label">Tổng số công việc</p>
              </div>
            </div>
          </div>
          <div className="stats-card flex-1">
            <div className="flex items-center gap-3">
              <div className="stats-icon">✅</div>
              <div>
                <h3 className="stats-number">{todos.filter(todo => todo.completed).length}</h3>
                <p className="stats-label">Đã hoàn thành</p>
              </div>
            </div>
          </div>
          <div className="stats-card flex-1">
            <div className="flex items-center gap-3">
              <div className="stats-icon">⏳</div>
              <div>
                <h3 className="stats-number">{todos.filter(todo => !todo.completed).length}</h3>
                <p className="stats-label">Chưa hoàn thành</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
