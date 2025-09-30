import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-white py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <span className="text-2xl font-bold text-white">
              Thoughtful<span className="text-accent-500">.</span>
            </span>
            <p className="text-secondary-300 mt-4 max-w-md">
              A personal blog sharing thoughts, research, and insights on technology, science, lifestyle, and current events.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-secondary-300 hover:text-white transition">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-secondary-300 hover:text-white transition">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-secondary-300 hover:text-white transition">
                <i className="fab fa-github text-xl"></i>
              </a>
            </div>
          </div>
       
          
        </div>
        <div className="border-t border-secondary-700 mt-8 pt-8 text-center text-secondary-400 text-sm">
          <p>&copy; 2025 Thoughtful Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;