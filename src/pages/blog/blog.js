import React, { useState, useEffect } from 'react';
import './blog.css';
// import Button from '../../buttons/button';


const Blog = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(false)

    const loadPosts = async () => {
        setLoading(true);
        const responsePosts = await fetch('https://run.mocky.io/v3/2b3ffce3-1202-487c-ab84-1d10388fa688')
        const posts = await responsePosts.json()
        setPosts(posts);
        setLoading(false);
    }

    useEffect(()=>{
        loadPosts();
    }, [])

    return (
        <div className="blog">
            {/* <Button handleClick={handleLoadPosts}>
                {loading? 'Loading': 'Load Posts into State'}
            </Button> */}
            
            {loading && <div>Loading</div>}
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