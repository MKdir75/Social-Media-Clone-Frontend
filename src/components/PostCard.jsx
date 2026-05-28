import React from "react";
import API from "../utils/api";

const PostCard = ({ post }) => {
  const handleLike = async () => {
    try {
      await API.post(`/posts/${post._id}/like`);
      alert("Post liked!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async () => {
    try {
      await API.post(`/posts/${post._id}/comment`, { text: "Nice post!" });
      alert("Comment added!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white shadow-md rounded p-4 mb-4">
      <h3 className="font-bold">{post.user}</h3>
      <p>{post.content}</p>
      <div className="flex gap-4 mt-2">
        <button onClick={handleLike} className="text-blue-500">Like</button>
        <button onClick={handleComment} className="text-green-500">Comment</button>
      </div>
    </div>
  );
};

export default PostCard;
