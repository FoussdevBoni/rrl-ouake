

// src/components/common/PostCard.tsx
import React from 'react';
import { Card } from '../ui/Card';
import { Post } from '../../utils/database';
import { formatDate } from '../../utils/date';
import { getImg } from '../../functions/extractImageUrlFromContent';

interface PostCardProps {
  post: Post;
  onClick: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  
  return (
    <Card onClick={onClick} className="overflow-hidden">
      {post.content.rendered && (
        <img
          src={getImg(post.content.rendered) || "/default.jpg"} 
          alt={post.title.rendered}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 
          className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />
        <div 
          className="text-gray-600 text-sm mb-3 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
        />
        <div className="text-xs text-gray-500">
          {formatDate(post.date)}
        </div>
      </div>
    </Card>
  );
};
