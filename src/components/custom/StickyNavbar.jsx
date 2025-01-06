import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import logo from "../../assets/Novax.png"; 
import { BookOpen, CircleUser, MapPin, Menu, Phone, Search, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

function StickyNavbar() {
  const [value, setValue] = useState("");
  const [openMenu, setOpenMenu] = useState(true);
  return (
    <div className="sticky border-b bg-white top-0 z-50 flex justify-between gap-4 lg:gap-12 items-center px-4 lg:px-10 py-4 lg:py-8">
      <div className="flex justify-between items-center gap-4 bg-white">
      <span  onClick={()=>setOpenMenu(false)}>
            <Menu className="block cursor-pointer lg:hidden h-6 w-6"/> 
        </span>
      <Link to='/'><img src={logo} alt="logo" className="w-[140px] max-h-[50px] lg:w-[180px]" /></Link>
      </div>
      <ul className={`${!openMenu ? 'top-[0px] opacity-100 h-[100vh]' :'top-[-1000px]'} lg:flex lg:items-center lg:text-[17px] lg:gap-8 z-[100] lg:z-auto lg:static absolute left-0 bg-white md:w-[40vw]
      lg:w-auto lg:opacity-100 opacity-0 transition-all ease-in duration-500`}>
        <li className="bg-custom-green lg:hidden text-white flex justify-between p-4 lg:p-0 border-b lg:border-none">
          <span>Menu</span>
          <X onClick={()=>setOpenMenu(prev=>!prev)} className="block cursor-pointer lg:hidden h-6 w-6"/>
        </li>
        <li onClick={()=>setOpenMenu(true)} className="nav-link p-4 lg:p-0 border-b lg:border-none">
          <Link to='/about'>About Us</Link>
        </li>
        <li onClick={()=>setOpenMenu(true)} className="nav-link p-4 lg:p-0 border-b lg:border-none">
          <HoverCard className='mt-10 w-[100vw]'>
            <HoverCardTrigger asChild>
                <Link to='/category/products/all-products'>Products</Link>
            </HoverCardTrigger>
            <HoverCardContent className='hidden lg:block w-[100vw] mt-8 py-10'>
              <div className="grid grid-cols-4 justify-between px-10">
                <div>
                  <Link to="/category/products/Crop Protection Products" className="font-semibold">Crop Protection</Link>
                  <ul className="mt-5">
                    <li className="text-custom-green">
                      <Link to="/">Herbicides</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Fungicides</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Insecticides</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <Link to="/category/products/Crop Nutrition Products" className="font-semibold">Crop Nutrition</Link>
                  <ul className="mt-5">
                    <li className="text-custom-green">
                      <Link to="/">Novax</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Tripple 19</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Tripple 20</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <Link to="/category/products/Seeds" className="font-semibold">Storage</Link>
                  <ul className="mt-5">
                    <li className="text-custom-green">
                      <Link to="/">Cabbage Seeds</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Onion Seeds</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Tomato Seeds</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Collard Seeds</Link>
                    </li>
                    <li className="text-custom-green">
                      <Link to="/">Pepper Seeds</Link>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                <Link to="/category/products/Public Health Products" className="font-semibold">Tanning Agents</Link>
                {/* <Link to="/category/products/Disinfectants" className="font-semibold">Disinfectants</Link> */}
                </div>
              </div>
            </HoverCardContent>
        </HoverCard>
        </li>
        <li onClick={()=>setOpenMenu(true)} className="nav-link p-4 lg:p-0 border-b lg:border-none">
          {" "}
          <Link to="/news-articles">Newsletter</Link>{" "}
        </li>
        <li onClick={()=>setOpenMenu(true)} className="nav-link p-4 lg:p-0 border-b lg:border-none">
          <Link to="/shop-default">Shop</Link>
        </li>
        <li onClick={()=>setOpenMenu(true)} className="nav-link p-4 lg:p-0 border-b lg:border-none">
          <Link to='/jobs'>Careers</Link>
        </li>
        <li onClick={()=>setOpenMenu(true)} className="nav-link p-4 lg:p-0 border-b lg:border-none">
          <Link to="/info/contact-2">Contact</Link>
        </li>
        <ul className="lg:hidden flex flex-col-reverse space-y-1 mt-5 px-4 gap-4">
          <li className="flex items-center gap-2">
          <Phone color="#67AD5C" size={18} />
          <span>Toll-free:</span>{" "}
          <span className="text-custom-green font-semibold">
            0800 721 498
          </span>
          </li>
            <li onClick={()=>setOpenMenu(true)}>
              <Link to='/my-account' className="flex gap-2 items-center hover:text-custom-green">
              <CircleUser color="#67AD5C" size={18} />
              <span>Login / Register</span>
              </Link>
            </li>
            <li onClick={()=>setOpenMenu(true)}>
            <Link to='/info/order-tracking' className="flex gap-2 items-center hover:text-custom-green">
            <MapPin color="#67AD5C" size={18} />
            <span>Order tracking</span>
            </Link>
              
            </li>
            <li onClick={()=>setOpenMenu(true)} className="flex gap-2 items-center">
              <BookOpen color="#67AD5C" size={18} />
              <span>Download Product Catalog</span>
            </li>
          </ul>
      </ul>
      <div className="lg:flex-grow flex items-center gap-4 lg:gap-6 ">
        <div className="hidden lg:block lg:relative lg:flex-grow">
          <Input
            onChange={(e) => setValue(e.target.value)}
            value={value}
            className=" lg:block rounded-full placeholder:text-gray-400 focus-visible:placeholder:text-gray-700 focus-visible:ring-transparent"
            placeholder="Search..."
          />
          <Search className="h-4 w-4 absolute top-3 right-3 text-slate-600" />
        </div>
          <Search className="lg:hidden h-5 w-5 text-slate-600" />
        <Link to='/shop-2/checkout-2' className="transition cursor-pointer hover:text-custom-green">
            <div className="relative w-fit">
            <ShoppingCart />
            <span className="absolute -top-[5px] -right-[6px] size-4 grid place-content-center bg-custom-green rounded-full text-xs text-white ">0</span>
            </div>
        <span className="hidden lg:block text-xs">KSHs 0.00</span>
        </Link>
      </div>
    </div>
  );
}

export default StickyNavbar;
