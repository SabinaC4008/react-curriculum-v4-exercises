import './Lesson07Styles.css';

import { getPosts } from './api.js';
import { useEffect, useState } from 'react';

export default function FetchOnRender() {
  const [posts, setPosts] = useState('');

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  return (
    <div className="root">
      <h1 className="heading">Fetch list of posts on render</h1>
      <div className="content">
        TODO: Replace me with fetched data when the component renders
        {/*posts.map(blog => {<div><h>{blog.title}</h> <p>{blog.body}</p></div>})*/}
      </div>
    </div>
  );
}
