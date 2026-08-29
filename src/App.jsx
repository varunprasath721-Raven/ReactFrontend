import React, { useState, useEffect } from 'react';
import axios from 'axios';
import List from './components/List.jsx';
import Add from './components/Add.jsx';

const API_URL = 'https://djangobackend-e8pn.onrender.com/api';

function App() {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        axios
            .get(`${API_URL}/todos/`)
            .then((res) => {
                console.log("Todos:", res.data);
                setTodos(res.data);
            })
            .catch((error) => {
                console.error("GET TODO ERROR:", error);
            });
    }, []);

    const handleAdd = (newTodo) => {
        setTodos((prev) => [...prev, newTodo]);
    };

    return (
        <div>
            <h1>Todo List</h1>

            <Add onAdd={handleAdd} />

            <List
                todos={todos}
                setTodos={setTodos}
            />
        </div>
    );
}

export default App;
