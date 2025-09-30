import React from 'react';

const Header = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-10 border-b border-secondary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary-700">
              Thoughtful<span className="text-accent-600">.</span>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-secondary-600 hover:text-primary-600 transition font-medium">Home</a>
            <a href="#" className="text-secondary-600 hover:text-primary-600 transition font-medium">About</a>
            <a href="#" className="text-secondary-600 hover:text-primary-600 transition font-medium">Archive</a>
            <a href="#" className="text-secondary-600 hover:text-primary-600 transition font-medium">Contact</a>
          </div>
          <div className="flex items-center md:hidden">
            <button className="text-secondary-600">
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;