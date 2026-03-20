import { React, useState } from "react";
import { useNavigate } from "react-router-dom";
import profileImg from "../assets/user.png";
import { updateProfile } from "../services/authService";
import backImg from "../assets/back.png";

const ProfilePage = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [selectedImg, setselectedImg] = useState(null);
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  console.log("User : ", user);

  const handleBack = () => {
    navigate("/chat");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImg) {
      await updateProfile({ name, bio });
      navigate("/chat");
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(selectedImg);
    reader.onload = async () => {
      const base64Image = reader.result;
      await updateProfile({
        profilePic: base64Image,
        name,
        bio,
      });

      navigate("/chat");
    };
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="relative glass w-5/6 max-w-2xl text-white flex items-center justify-between max-sm:flex-col-reverse rounded-lg">
        <img
          className=" absolute top-3 left-2 w-6 h-6 cursor-pointer invert brightness-0"
          src={backImg}
          alt="backward"
          onClick={handleBack}
        />

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 p-10 flex-1"
        >
          <label
            htmlFor="avatar"
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              onChange={(e) => setselectedImg(e.target.files[0])}
              type="file"
              id="avatar"
              accept=".png, .jpg, .jpeg"
              hidden
            />
            <img
              src={selectedImg ? URL.createObjectURL(selectedImg) : profileImg}
              alt=""
              className={`w-12 h-12 rounded-full${selectedImg ? "" : " border p-1 invert brightness-0 "}`}
            />
            upload profile image
          </label>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            required
            placeholder="Your name"
            className="p-2 border border-white/30 rounded-md bg-white/10 focus:outline-none focus:ring-2 focus:ring-violet-300 placeholder:text-white/60"
          />
          <textarea
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            placeholder="Write profile bio"
            required
            className="p-2 border border-white/30 rounded-md bg-white/10 focus:outline-none focus:ring-2 focus:ring-violet-300 placeholder:text-white/60"
            rows={4}
          ></textarea>

          <button
            type="submit"
            className="bg-gradient-to-r from-purple-400 to-violet-600 text-white p-2 rounded-full text-lg cursor-pointer"
          >
            Save
          </button>
        </form>

        <div className="  border rounded-lg px-10 py-15 m-5">
          <img
            src={user.profilePic}
            alt="Profile Image"
            className="w-35 h-35 rounded-full border p-2"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
