import React from 'react';
import { useAppContext } from '../context/AppContext';

const pseudoStat = (userId, base, range) =>
  base + ((userId * 37 + base) % range);

const UserCard = ({ user, index }) => {
  const { likedUsers, followedUsers, toggleLike, toggleFollow } =
    useAppContext();

  const isLiked    = likedUsers.has(user.id);
  const isFollowed = followedUsers.has(user.id);

  const posts     = pseudoStat(user.id, 12, 200);
  const followers = pseudoStat(user.id, 48, 1200);
  const likes     = pseudoStat(user.id, 80, 5000) + (isLiked ? 1 : 0);

  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="user-card">
      <div className="card-header">
        <div className="avatar">{initials}</div>

        <div className="card-info">
          <div className="card-name">{user.name}</div>
          <div className="card-username">@{user.username}</div>
        </div>

        <button
          className={`follow-btn ${isFollowed ? 'following' : ''}`}
          onClick={() => toggleFollow(user.id)}
        >
          {isFollowed ? '✓ Diikuti' : '+ Ikuti'}
        </button>
      </div>

      <div>
        <div className="card-detail">
          <span className="detail-icon">✉️</span>
          <span className="detail-text">{user.email.toLowerCase()}</span>
        </div>
        <div className="card-detail">
          <span className="detail-icon">📍</span>
          <span className="detail-text">{user.address.city}</span>
        </div>
        <div className="card-detail">
          <span className="detail-icon">🌐</span>
          <span className="detail-text">{user.website}</span>
        </div>
        <div className="card-detail">
          <span className="detail-icon">🏢</span>
          <span className="detail-text">{user.company.name}</span>
        </div>
      </div>

      <div className="card-footer">
        <div className="card-stats">
          <div className="stat-item">
            <span className="stat-num">{posts}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{followers.toLocaleString()}</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">{likes.toLocaleString()}</span>
            <span className="stat-label">Likes</span>
          </div>
        </div>

        <button
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={() => toggleLike(user.id)}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span>
          <span>{isLiked ? 'Liked' : 'Like'}</span>
        </button>
      </div>
    </div>
  );
};

export default UserCard;
