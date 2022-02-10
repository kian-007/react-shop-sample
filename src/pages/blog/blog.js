import React, { useState, useEffect } from 'react';
import './blog.css';
// import Button from '../../buttons/button';


const Blog = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(false)

    const loadPosts = async () => {
        setLoading(true);
        const responsePosts = await fetch('https://run.mocky.io/v3/02ecf6d9-9fce-4c57-9562-b6fc88ef32ae')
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
                        <p className="blogContent">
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