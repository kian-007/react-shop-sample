import React, { useState } from 'react';
import './blog.css';
import POSTS from './POSTS.json';
import Button from '../../buttons/button';


const Blog = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(false)
    const handleLoadPosts = () => {
        setLoading(true);
        setTimeout(() =>{
            setPosts(POSTS);
            setLoading(false);
        },1000)
    }
    return (
        <div className="blog">
            <Button handleClick={handleLoadPosts}>
                {loading? 'Loading': 'Load Posts into State'}
            </Button>
            {posts.length === 0 && <div>No Posts!</div>}
            {posts.length > 0 &&(
            <ul>
                {posts.map((post) => (
                    <li>
                        <h3>{post.title}</h3>
                        <p>
                            {post.content}
                        </p>
                    </li>
                ))}
            </ul>
            )}
        </div>
    );
};

export default Blog;