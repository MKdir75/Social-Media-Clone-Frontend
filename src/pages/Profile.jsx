import React, { useEffect, useState } from "react";
import ProfileCard from "../components/ProfileCard";
import API from "../utils/api";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/auth/me");
        setUser(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="p-4">
      {user ? <ProfileCard user={user} /> : <p>Loading profile...</p>}
    </div>
  );
};

export default Profile;
