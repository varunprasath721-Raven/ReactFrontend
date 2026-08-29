import React, { useState } from 'react';
import axios from 'axios';

function Add({ onAdd }) {
    const [title, setTitle] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await axios.post('https://djangobackend-e8pn.onrender.com/api/todos/', {
            title,
            completed: false
        });
        onAdd(response.data);
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add todo"
                required
            />
            <button type="submit">Add</button>
        </form>
    );
}

export default Add;
