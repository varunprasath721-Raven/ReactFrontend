import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'https://djangobackend-e8pn.onrender.com/api';

function Add({ onAdd }) {
    const [title, setTitle] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                `${API_URL}/todos/`,
                {
                    title: title,
                    completed: false
                }
            );

            onAdd(response.data);
            setTitle('');

        } catch (error) {
            console.error("ADD TODO ERROR:", error);
        }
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

            <button type="submit">
                Add
            </button>
        </form>
    );
}

export default Add;
