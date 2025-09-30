import React from 'react';

const NewPostsSection = () => {
  const newPosts = [
    {
      id: 1,
      title: "The Ethics of Data Collection",
      date: "June 18, 2023",
      category: "Technology",
      icon: "fas fa-microchip",
      iconColor: "bg-blue-100 text-blue-600"
    },
    {
      id: 2,
      title: "Sustainable Travel Practices",
      date: "June 12, 2023",
      category: "Lifestyle",
      icon: "fas fa-leaf",
      iconColor: "bg-green-100 text-green-600"
    },
    {
      id: 3,
      title: "The Psychology of Color in Marketing",
      date: "June 8, 2023",
      category: "Research",
      icon: "fas fa-palette",
      iconColor: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-secondary-100">
      <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center">
        <i className="fas fa-bolt text-accent-500 mr-2"></i> New Posts
      </h2>
      <div className="space-y-4">
        {newPosts.map(post => (
          <div key={post.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-secondary-50 transition">
            <div className={`w-12 h-12 rounded-lg ${post.iconColor} flex items-center justify-center flex-shrink-0`}>
              <i className={post.icon}></i>
            </div>
            <div>
              <h3 className="font-medium text-secondary-800 hover:text-primary-600 cursor-pointer">{post.title}</h3>
              <div className="flex items-center mt-1">
                <span className="text-xs text-secondary-500">{post.date}</span>
                <span className="mx-2 text-secondary-300">•</span>
                <span className="text-xs text-secondary-500">{post.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewPostsSection;