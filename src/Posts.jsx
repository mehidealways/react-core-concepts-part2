import { use } from 'react';
import Post from './Post';

export default function Posts({ postPromise }) {
  const posts = use(postPromise);
  console.log(posts);
  return (
    <div className="bordered">
      <h3>All posts are here : {posts.length}</h3>
      {posts.map(post => (
        <Post key={post.id} post={post}></Post>
      ))}
    </div>
  );
}
