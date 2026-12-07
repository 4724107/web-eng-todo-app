import type { Todo } from "@/lib/types";
import { TodoItem } from "./TodoItem";
import { todo } from "node:test";

type TodoListProps = { todos: Todo[] };

export function TodoList({ todos }: TodoListProps) {
    return (
      <ul>{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}</ul>
    );
}