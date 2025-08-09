import {
  Bell,
  Building2,
  LayoutDashboard,
  Menu,
  Telescope,
  X,
} from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [hamburgerOpen, setHamburgerOpen] = useState<boolean>(false);
  return (
    <>
      <header className="border-b-2 border-gray-200 flex items-center justify-between px-4 lg:px-8 py-4">
        <div>
          <h1 className="text-xl w-full overflow-hidden ">
            <span className="text-blue-500 font-bold  underline">G</span>
            <span>Lyte</span>
          </h1>
        </div>
        <div>
          <div className="lg:hidden relative cursor-pointer">
            <div onClick={() => setHamburgerOpen(true)} className="">
              <Menu />
            </div>

            <div
              className={`fixed w-[90vw] transition-all duration-500 top-0 h-[100dvh] py-4 px-4 bg-white shadow-[0px_40px_100px_10px_rgba(0,0,0,0.4)] z-100 ${
                hamburgerOpen ? "right-0" : "-right-[110%]"
              }`}
            >
              <div className="flex justify-end">
                <div
                  onClick={() => setHamburgerOpen(false)}
                  className="rounded-full w-8 h-8 flex justify-center items-center border-blue-500 text-blue-500 border "
                >
                  <X size={20} />
                </div>
              </div>
              <nav className="mt-4">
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

                      <span className={``}>{item.text}</span>
                    </div>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
        <div className="lg:flex items-center gap-8 hidden">
          <div className="text-blue-500 relative bg-gray-200 w-8 h-8 rounded-full flex justify-center items-center">
            <span className="inline-block w-2 h-2 rounded-full bg-blue-500 top-0 right-0 absolute"></span>
            <Bell size={20} />
          </div>

          <div className="flex items-center px-2 rounded-full gap-2">
            <p className="">John Doe</p>
            <div className="w-10 h-10 rounded-full bg-gray-200"></div>
          </div>
        </div>
      </header>
    </>
  );
}
