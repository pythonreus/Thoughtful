import React from 'react';

const FilterSection = ({ onSearchChange, onCategoryChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-secondary-100">
      <h2 className="text-xl font-semibold text-secondary-800 mb-4">Find Articles</h2>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-1/2">
          <label htmlFor="search" className="block text-sm font-medium text-secondary-700 mb-2">Search by Title</label>
          <div className="relative">
            <input 
              type="text" 
              id="search" 
              placeholder="What are you looking for?" 
              className="w-full pl-10 pr-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-secondary-50"
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <i className="fas fa-search absolute left-3 top-3.5 text-secondary-400"></i>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <label htmlFor="category" className="block text-sm font-medium text-secondary-700 mb-2">Filter by Category</label>
          <select 
            id="category" 
            className="w-full px-4 py-3 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-secondary-50"
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="technology">Technology</option>
            <option value="science">Science</option>
            <option value="lifestyle">Lifestyle</option>
            <option value="research">Research</option>
            <option value="news">News</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;