import {
  Bell,
  Building2,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Settings,
  Telescope,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState<boolean>(true);
  return (
    <div
      className={`px-4 min-h-[100dvh] hidden lg:block transition-all duration-700 py-3 ${
        open ? "w-[300px]" : "w-[100px]"
      }`}
    >
      <div className=" px-2 flex flex-col rounded-2xl relative bg-blue-200 py-5 h-full shadow-xl">
        <div
          onClick={() => setOpen(!open)}
          className="absolute w-10 h-10 bg-blue-500 text-white translate-x-1/2 rounded-full right-0 top-10 border flex justify-center items-center"
        >
          <span
            className={`${
              open ? "rotate-180" : "rotate-0"
            } transition-all duration-700`}
          >
            <ChevronRight size={28} />
          </span>
        </div>
        <h1 className="text-3xl mb-12 px-4 w-full overflow-hidden">
          <span className="text-blue-500 font-bold  underline">G</span>
          {open && <span>Lyte</span>}
        </h1>

        <div className="w-full overflow-hidden">
          <nav>
            <ul className="flex flex-col gap-3">
              {[
                { icon: <LayoutDashboard />, text: "Dashboard" },
                { icon: <Telescope />, text: "Explore" },
                { icon: <Building2 />, text: "Organisations" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center  gap-1 transition-all duration-300 hover:bg-white/30 font-medium cursor-pointer px-4 py-2 rounded-lg"
                >
                  <span>{item.icon}</span>

                  <span className={`${open ? `opacity-100` : `opacity-0`}`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </ul>
          </nav>
        </div>

        <div className=" mt-auto flex flex-col bg-white/30 shadow-xl w-full overflow-hidden rounded-xl">
          {[
            { icon: <Settings size={20} />, text: "Settings" },
            { icon: <Bell size={20} />, text: "Notifications" },
            { icon: <LogOut size={20} />, text: "Logout" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex gap-2 items-center relative px-4 py-2 hover:before:content-[''] before:absolute before:w-0 before:h-0  hover:before:bg-blue-300 before:top-0 before:left-0 hover:before:w-full hover:before:h-full before:transition-all before:duration-300 transition-all duration-500  before:origin-bottom-right hover:text-white text-black before:z-[2]"
            >
              <span className="relative z-10">{item.icon}</span>
              <span
                className={`${
                  open ? `opacity-100` : `opacity-0`
                } relative z-10`}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
