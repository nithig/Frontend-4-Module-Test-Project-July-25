import React from 'react';
import { useSelector } from 'react-redux';
import PostCard from './PostCard';

const HomePage = () => {
  const { posts, loading, error } = useSelector((state) => state);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="container">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default HomePage;
