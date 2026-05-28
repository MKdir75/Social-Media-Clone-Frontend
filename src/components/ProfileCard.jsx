import React, { useState, useEffect } from "react";
import API from "../utils/api";

const ProfileCard = ({ user }) => {
  const [isFollowing, setIsFollowing] = useState(false);

  // Initial follow status fetch
  useEffect(() => {
    const checkFollowStatus = async () => {
      try {
        const res = await API.get(`/users/${user._id}/isFollowing`);
        setIsFollowing(res.data.isFollowing);
      } catch (err) {
        console.error(err);
      }
    };
    checkFollowStatus();
  }, [user._id]);

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await API.put(`/users/${user._id}/unfollow`);
        setIsFollowing(false);
      } else {
        await API.put(`/users/${user._id}/follow`);
        setIsFollowing(true);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="bg-gray-100 p-4 rounded shadow-md">
      <h2 className="font-bold text-lg">{user.name}</h2>
      <p>{user.bio}</p>
      <button
        onClick={handleFollow}
        className={`px-4 mt-2 rounded ${
          isFollowing ? "bg-red-500 text-white" : "bg-blue-500 text-white"
        }`}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
};

export default ProfileCard;
