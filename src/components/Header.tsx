import { Bell } from "lucide-react";

const Header = () => {
  return (
    <div className="flex justify-between p-4 items-center">
      <img
        src="https://i.pravatar.cc/400?img=26"
        className="w-12 h-12 rounded shadow border-4 border-white"
      />
      <Bell />
      <div className="bg-yellow-400 w-3 h-3 rounded-full absolute top-0 right-0 " />
    </div>
  );
};

export default Header;
