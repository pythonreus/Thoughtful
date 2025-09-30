import React from 'react';

const PostCard = ({ post }) => {
  const getCategoryClass = (category) => {
    const classes = {
      technology: 'category-tech',
      science: 'category-science',
      lifestyle: 'category-lifestyle',
      research: 'category-research',
      news: 'category-news'
    };
    return classes[category] || 'category-tech';
  };

  return (
    <div className="post-card bg-white rounded-xl shadow-sm overflow-hidden border border-secondary-100" data-category={post.category}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <span className={`${getCategoryClass(post.category)} text-xs font-semibold px-3 py-1 rounded-full`}>
            {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
          </span>
          <span className="text-secondary-400 text-sm">
            <i className="far fa-clock mr-1"></i>
            {post.readTime}
          </span>
        </div>
        <h3 className="text-xl font-bold text-secondary-800 mb-3">{post.title}</h3>
        <p className="text-secondary-600 mb-4 leading-relaxed">{post.excerpt}</p>
        <div className="flex justify-between items-center pt-4 border-t border-secondary-100">
          <span className="text-secondary-500 text-sm">{post.date}</span>
          <a href="#" className="text-primary-600 font-medium hover:text-primary-700 flex items-center">
            Read More <i className="fas fa-arrow-right ml-2 text-sm"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PostCard;