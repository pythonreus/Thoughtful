import React from 'react';

const WelcomeBanner = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      <div className="welcome-card rounded-2xl p-8 text-white">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mr-4">
            <i className="fas fa-pen-nib text-xl"></i>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Welcome to My Digital Space</h1>
            <p className="text-white/90">A place for thoughts, ideas, and discoveries</p>
          </div>
        </div>
        <p className="text-lg md:text-xl opacity-95 leading-relaxed">
          This is my personal corner of the internet where I share my thoughts, news reporting, and research findings. 
          Here you'll find articles on technology, science, lifestyle, and more. Feel free to explore and join the conversation!
        </p>
        <div className="mt-6 flex space-x-4">
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">Thoughtful Writing</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">Research Insights</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">News Analysis</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;