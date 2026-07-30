import userMenu from "../../assets/bar-menu.png";
import PopupMenu from "../common/PopupMenu";
import avator from "../../assets/user.png";
import Loader from "../common/Loader";

const UserList = ({
  users,
  selectedUser,
  setSelectedUser,
  onlineUsers,
  showMenu,
  openMenu,
  loading,
}) => {
  return (
    <div className="h-full flex flex-col text-white">
      <div className="h-14 flex justify-between items-center px-4 ">
        <h2 className="text-lg font-semibold">Users</h2>
        <div className="relative flex items-center justify-center p-1 hover:bg-gray-700 rounded-sm  ">
          <img
            src={userMenu}
            alt="menu"
            className="cursor-pointer w-8 invert brightness-0 "
            onClick={showMenu}
          />
          {openMenu && <PopupMenu />}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain p-2 scrollbar-custom">
        <hr />
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <Loader />
          </div>
        ) : (
          users.map((user) => {
            const isOnline = onlineUsers[user._id];

            return (
              <div
                key={user._id}
                onClick={() => setSelectedUser(user)}
                className={`flex items-center p-3 cursor-pointer rounded-lg my-2 transition bg-gray-500/20
                 ${
                   selectedUser && selectedUser._id === user._id
                     ? "bg-gray-600/70 text-white"
                     : "hover:bg-gray-500"
                 }`}
              >
                <div className="relative">
                  <div className="rounded-full ">
                    <img
                      src={user.profilePic || avator}
                      className={`${user.profilePic ? "rounded-full w-10 h-10 md:w-12 md:h-12 object-cover shrink-0" : "rounded-full w-10 h-10 md:w-12 md:h-12 shrink-0 bg-gray-400 p-1 "}`}
                    />
                  </div>
                  {isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                  )}
                </div>
                <p className="ml-3 text-sm md:text-base font-medium truncate">
                  {user.name}
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default UserList;
