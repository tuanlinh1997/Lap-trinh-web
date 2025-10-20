import type { Todo } from "../App";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onDeleteTodo: (id: number) => void;
  onToggleTodo: (id: number) => void;
  onEditTodo: (id: number, newText: string) => void;
}

function TodoList({ todos, onDeleteTodo, onToggleTodo, onEditTodo }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">Chưa có công việc nào</h3>
        <p className="text-gray-500">Hãy thêm công việc đầu tiên của bạn!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
      {todos.map((todo, index) => (
        <div
          key={todo.id}
          className="animate-slide-in"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <TodoItem
            todo={todo}
            onDeleteTodo={onDeleteTodo}
            onToggleTodo={onToggleTodo}
            onEditTodo={onEditTodo}
          />
        </div>
      ))}
    </div>
  );
}

export default TodoList;
