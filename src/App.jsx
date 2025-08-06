import React, { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import HomePage from './components/Homepage';
import DetailPage from './components/DetailPage';
import { useDispatch } from 'react-redux';
import { fetchPosts } from './redux/actions';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    console.log('Fetching posts...');
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/item/:id" element={<DetailPage />} />
    </Routes>
  );
};

export default App;
