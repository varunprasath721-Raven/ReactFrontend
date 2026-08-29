import React, { useState, useEffect } from 'react';
import axios from 'axios';
import List from './components/List.jsx';
import Add from './components/Add.jsx';

function App() {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        axios.get('https://djangobackend-e8pn.onrender.com/api/todos/')
            .then(res => setTodos(res.data));
    }, []);

    const handleAdd = (newTodo) => {
        setTodos([...todos, newTodo]);
    };

    return (
        <div>
            <h1>Todo List</h1>
            <Add onAdd={handleAdd} />
            <List todos={todos} setTodos={setTodos} />
        </div>
    );
}

export default App;
