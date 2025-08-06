import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  const title = post.title.length > 20 ? post.title.slice(0, 20) + '...' : post.title;
  const body = post.body.length > 50 ? post.body.slice(0, 50) + '... Read More' : post.body;

  return (
    <div className="card">
      <img src={`https://picsum.photos/200?random=${post.id}`} alt="random" />
      <h3>{title}</h3>
      <p>{body}</p>
      <Link to={`/item/${post.id}`}>View Details</Link>
    </div>
  );
};

export default PostCard;
