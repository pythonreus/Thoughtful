import React from 'react';

const CategoriesSection = () => {
  const categories = [
    { name: "Technology", count: 12, color: "bg-blue-500" },
    { name: "Science", count: 8, color: "bg-green-500" },
    { name: "Lifestyle", count: 15, color: "bg-purple-500" },
    { name: "Research", count: 6, color: "bg-yellow-500" },
    { name: "News", count: 10, color: "bg-red-500" }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-secondary-100">
      <h2 className="text-xl font-semibold text-secondary-800 mb-4 flex items-center">
        <i className="fas fa-folder-open text-accent-500 mr-2"></i> Categories
      </h2>
      <div className="space-y-3">
        {categories.map((category, index) => (
          <a 
            key={index} 
            href="#" 
            className="flex justify-between items-center py-2 px-3 rounded-lg text-secondary-700 hover:bg-secondary-50 hover:text-primary-600 transition"
          >
            <div className="flex items-center">
              <span className={`w-2 h-2 rounded-full ${category.color} mr-3`}></span>
              <span>{category.name}</span>
            </div>
            <span className="bg-secondary-100 text-secondary-800 text-xs font-medium px-2 py-1 rounded-full">
              {category.count}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default CategoriesSection;