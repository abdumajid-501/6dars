import { HiMiniBars3 } from "react-icons/hi2";
import { HiDotsHorizontal } from "react-icons/hi";
function Navbar() {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-none">
        <button className="btn btn-square btn-ghost text-2xl">
          <HiMiniBars3 />
        </button>
      </div>
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">FN-45</a>
      </div>
      <div className="flex-none">
        <button className="btn btn-square btn-ghost text-2xl">
          <HiDotsHorizontal />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
