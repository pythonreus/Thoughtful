import React, { useState, useEffect } from 'react';
import FilterSection from './FilterSection';
import PostCard from './PostCard';
import NewPostsSection from './NewPostsSection';
import CategoriesSection from './CategoriesSection';

const PostsSection = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample data - same as your original HTML
  const samplePosts = [
    {
      id: 1,
      title: "The Future of Artificial Intelligence",
      category: "technology",
      excerpt: "Exploring how AI is transforming industries and what we can expect in the coming years as machine learning becomes more sophisticated.",
      date: "June 15, 2023",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Breakthroughs in Renewable Energy",
      category: "science",
      excerpt: "New discoveries that could revolutionize how we power our world sustainably, from solar innovations to next-gen batteries.",
      date: "June 10, 2023",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Mindfulness in a Digital World",
      category: "lifestyle",
      excerpt: "Practical tips for staying present and balanced in our increasingly connected lives, without completely disconnecting.",
      date: "June 5, 2023",
      readTime: "4 min read"
    },
    {
      id: 4,
      title: "Urbanization and Mental Health",
      category: "research",
      excerpt: "A comprehensive study on how city living affects our psychological well-being and strategies for urban wellness.",
      date: "May 28, 2023",
      readTime: "10 min read"
    },
    {
      id: 5,
      title: "Global Economic Shifts in 2023",
      category: "news",
      excerpt: "Analyzing the major economic trends and geopolitical factors shaping markets and international relations this year.",
      date: "May 22, 2023",
      readTime: "6 min read"
    },
    {
      id: 6,
      title: "The Ethics of Data Privacy",
      category: "technology",
      excerpt: "Examining the balance between data collection for innovation and protecting individual privacy rights in the digital age.",
      date: "May 15, 2023",
      readTime: "8 min read"
    }
  ];

  useEffect(() => {
    setPosts(samplePosts);
    setFilteredPosts(samplePosts);
  }, []);

  useEffect(() => {
    filterPosts();
  }, [searchTerm, selectedCategory, posts]);

  const filterPosts = () => {
    let filtered = posts;

    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    setFilteredPosts(filtered);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Blog Posts Section */}
        <div className="lg:w-2/3">
          <FilterSection 
            onSearchChange={handleSearchChange}
            onCategoryChange={handleCategoryChange}
          />

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="blogPosts">
            {filteredPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <NewPostsSection />
          <CategoriesSection />
          
        


{/* Newsletter Signup */}
<div 
  className="rounded-xl shadow-sm p-6 mt-6 text-white"
  style={{
    background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)'
  }}
>
  <h2 className="text-xl font-semibold mb-2">Stay Updated</h2>
  <p className="text-blue-100 mb-4">Get the latest articles delivered to your inbox.</p>
  <div className="flex">
    <input 
      type="email" 
      placeholder="Your email" 
      className="flex-grow px-4 py-2 rounded-l-lg text-white placeholder-gray-300 bg-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent" 
    />
    <button 
      className="px-4 py-2 rounded-r-lg font-medium transition text-white"
      style={{
        backgroundColor: '#f59e0b'
      }}
      onMouseOver={(e) => e.target.style.backgroundColor = '#d97706'}
      onMouseOut={(e) => e.target.style.backgroundColor = '#f59e0b'}
    >
      Subscribe
    </button>
  </div>
</div>




        </div>
      </div>
    </main>
  );
};

export default PostsSection;