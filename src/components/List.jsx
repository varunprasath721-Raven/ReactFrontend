import React from 'react';
import axios from 'axios';

const API_URL = 'https://djangobackend-e8pn.onrender.com/api';

function List({ todos, setTodos }) {

    const handleDelete = async (id) => {
        try {
            await axios.delete(
                `${API_URL}/todos/${id}/`
            );

            setTodos((prev) =>
                prev.filter((todo) => todo.id !== id)
            );

        } catch (error) {
            console.error("DELETE TODO ERROR:", error);
        }
    };


    const toggleComplete = async (todo) => {
        try {
            const response = await axios.put(
                `${API_URL}/todos/${todo.id}/`,
                {
                    title: todo.title,
                    completed: !todo.completed
                }
            );

            setTodos((prev) =>
                prev.map((t) =>
                    t.id === todo.id
                        ? response.data
                        : t
                )
            );

        } catch (error) {
            console.error("UPDATE TODO ERROR:", error);
        }
    };


    return (
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>

                    <span
                        style={{
                            textDecoration: todo.completed
                                ? 'line-through'
                                : 'none'
                        }}
                    >
                        {todo.title}
                    </span>

                    <button
                        onClick={() => toggleComplete(todo)}
                    >
                        {todo.completed ? 'Undo' : 'Done'}
                    </button>

                    <button
                        onClick={() => handleDelete(todo.id)}
                    >
                        Delete
                    </button>

                </li>
            ))}
        </ul>
    );
}

export default List;
