import React from "react";
import avator from "../../assets/user.png";

const RightSidebar = ({ selectedUser }) => {
  return (
    <div className="text-white">
      <img
        src={selectedUser.profilePic || avator}
        className={`w-35 h-35 rounded-full object-cover ${!selectedUser.profilePic ? "invert brightness-0 border-2 p-4 " : " "} `}
        alt="User profile image"
      />
      <div className="flex-col place-items-center py-2">
        <h3 className="text-3xl tracking-wide">{selectedUser.name}</h3>
        <p className="text-gray-400">~ {selectedUser.bio || "bio"} ~</p>
      </div>
    </div>
  );
};

export default RightSidebar;
