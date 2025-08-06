import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const DetailPage = () => {
  const { id } = useParams();
  const { posts } = useSelector((state) => state);
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) return <p>Post not found</p>;

  // Use a placeholder image service, e.g., picsum.photos
  const imageUrl = `https://picsum.photos/seed/${post.id}/600/260`;

  return (
    <div className="detail">
      <img
        src={imageUrl}
        alt="Post visual"
        style={{
          width: '100%',
          maxHeight: '260px',
          objectFit: 'cover',
          borderRadius: '12px',
          marginBottom: '1.2rem'
        }}
      />
      <h2>{post.title}</h2>
      <p><strong>Post ID:</strong> {post.id}</p>
      <p><strong>User ID:</strong> {post.userId}</p>
      <p>{post.body}</p>
    </div>
  );
};

export default DetailPage;
