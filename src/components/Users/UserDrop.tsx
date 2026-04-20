import { useState } from "react";
import icon_avatar from "@assets/icon_avatar.svg";
import icon_arrow from "@assets/icon_Arrow.svg";
const users = [
  {
    id: 1,
    name: "Broicad",
    avatar: icon_avatar,
    time: "10:00 AM - 22:00 PM",
  },
  {
    id: 2,
    name: "Peter",
    avatar: icon_avatar,
    time: "09:00 AM - 18:00 PM",
  },
  {
    id: 3,
    name: "Alex",
    avatar: icon_avatar,
    time: "12:00 PM - 20:00 PM",
  },
];
export default function UserDrop() {
  const [drop, setDrop] = useState(false);
  const [userSelected, setUerSelected] = useState(users[0]);
  return (
    <div className="relative bg-white rounded-xl p-1 shadow-sm">
      <div
        className="flex items-center gap-3 mt-2 cursor-pointer"
        onClick={() => setDrop(!drop)}
      >
        <img
          src={userSelected.avatar}
          alt=""
          className="w-10 h-10 rounded-[8px]"
        />

        <div className="flex items-center justify-between w-full">
          <div>
            <p className="font-medium text-left">{userSelected.name}</p>
            <p className="text-xs text-gray-400">{userSelected.time}</p>
          </div>

          <img
            src={icon_arrow}
            alt=""
            className={`w-4 h-4 transition ${drop ? "rotate-180" : ""}`}
          />
        </div>
      </div>

      {drop && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-lg p-2 z-50">
          {users.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setUerSelected(item);
                setDrop(false);
              }}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
            >
              <img src={icon_avatar} className="w-8 h-8 rounded-[6px]" />
              <div>
                <p className="font-medium text-left">{item.name}</p>
                <p className="text-xs text-gray-400">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
