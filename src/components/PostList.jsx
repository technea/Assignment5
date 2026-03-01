import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PostList.css';

const PostList = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
                setData(response.data);
                setError(null);
            } catch (err) {
                setError('Error fetching data from API');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="container">
            <h1>Public API Data Viewer</h1>
            <div className="data-list">
                {data.slice(0, 10).map((item) => (
                    <div key={item.id} className="item">
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PostList;
