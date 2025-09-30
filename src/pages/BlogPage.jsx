import React from 'react';
import Header from '../components/Header';
import WelcomeBanner from '../components/WelcomeBanner';
import PostsSection from '../components/PostsSection';
import Footer from '../components/Footer';



const BlogPage = () => {
  return (
    <div className="bg-secondary-50 text-secondary-900 min-h-screen">
      <Header />
      <WelcomeBanner />
      <PostsSection />
      <Footer />
    </div>
  );
};

export default BlogPage;