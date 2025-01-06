import { BookOpen, CircleUser, Headset, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  
  return (
      <div className="hidden lg:flex justify-between px-10 py-3 bg-[#f4f4f4]">
        <p className="flex items-center gap-2">
          <Headset color="#67AD5C" size={18} />
          <span className="text-sm">Call Us:</span>{""}
          <span className="text-custom-green text-sm font-semibold">
          +254 724 924292
          </span>
        </p>
        <div>
          <ul className="flex items-center gap-4">
            {/* <li>
              <Link to='/my-account' className="flex gap-1 items-center hover:text-custom-green">
              <CircleUser color="#67AD5C" size={16} />
              <span className="text-sm">Login / Register</span>
              </Link>
            </li>
            <li>
            <Link to='/info/order-tracking' className="flex gap-1 items-center hover:text-custom-green">
            <MapPin color="#67AD5C" size={16} />
            <span className="text-sm">Order tracking</span>
            </Link>
              
            </li> */}
            <li className="flex gap-1 items-center">
              <BookOpen color="#67AD5C" size={16} />
              <span className="text-sm">Download Product Catalog</span>
            </li>
          </ul>
        </div>
      </div>
  );
}

export default Navbar;
