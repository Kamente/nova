import Breadcrumbs from "@/components/custom/Breadcrumbs"
import { useMemo, useState } from "react"
import Pagination from "../components/custom/Pagination";
import { productsData } from "@/lib/productsData";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const sizes = ["100 Seeds", "100,000 Seeds", "1000 Seeds", "100g", "10KG", "1L", "250ml", "100 Seeds", "100,000 Seeds", "1000 Seeds", "100g", "10KG", "1L", "250ml",]

function Shop() {
    const [currentPage, setCurrentPage] = useState(1);
    const [amount, setAmount] = useState(0)
    const postsPerPage = 5;

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = productsData.slice(indexOfFirstPost, indexOfLastPost);

    const categoryCounts = useMemo(() => {
        const counts = {};
        productsData.forEach(product => {
            const category = product.cat;
            counts[category] = (counts[category] || 0) + 1; // Increment count
        });
        return counts;
    }, []);
  return (
    <div>
        <Breadcrumbs link="Shop" />
        <section className="mt-8 lg:mt-14 mb-24 px-4 lg:px-10 flex gap-10">
            <div className="hidden lg:block flex-1 space-y-8">
                    <ul>
                    {Object.entries(categoryCounts).map(([category, count]) => (
                        <li key={category} className="flex gap-3 items-center cursor-pointer py-3 font-semibold text-base border-b">
                            <span className="hover:text-custom-green">{category}</span>
                            <span className="text-gray-500 size-4 bg-[#ececec] text-[10px] grid place-content-center rounded-full">{count}</span>
                        </li>
                    ))}
                    </ul>
                    <div>
                        <h2 className="font-semibold mb-4">Product Size</h2>
                        {sizes.map((size,index)=>(
                            <button key={index} className={`p-2 mr-3 mb-3 text-gray-500 border rounded-sm text-sm hover:text-custom-green`}>{size}</button>
                        ))}
                    </div>
                    <div>
                        <div>
                            <label className="text-gray-400 text-sm">Min: <small className="text-sm text-black">KSHs 140</small> </label>
                            <label className="text-gray-400 text-sm">Min: <small className="text-sm text-black">KSHs {amount}</small> </label>
                        </div>
                    <input type="range" className="text-custom-green" id="points" name="points" min="140" max="50330" value={amount} onChange={(e)=>setAmount(parseInt(e.target.value))}/> 
                    </div>
            </div>
            <div className="flex-[3]">
            <h1 className="text-xl lg:text-3xl mb-6 lg:mb-0 font-semibold">Shop</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
            {currentPosts.map((post) => (
                <Link to={`/product/${post.name}`} key={post.id}>
                    <div className="shop-product relative h-[150px] md:h-[230px] lg:h-[270px]">
                    {post.onSale ? <span className="absolute z-10 top-2 left-2 size-10 grid place-content-center bg-red-500 rounded-full font-semibold text-white text-xs">SALE!</span> : null}
                    <img src={post.image} alt="article image" className="h-full w-full object-cover "/>
                    {post.image2 ? <img src={post.image2} alt="article image" className="hidden shop-product-overlay cursor-pointer h-full w-full object-cover "/> : ''}
                    <div className="cart absolute z-10 cursor-pointer bottom-3 right-3 px-2 rounded-full hover:text-custom-green hover:bg-white flex items-center flex-row-reverse gap-1">
                        <div className="grid place-content-center size-8 rounded-full bg-white">
                    <ShoppingCart size={18}/>
                        </div>
                    <span className="options text-[13px] font-semibold !text-black">Select options</span>
                    </div>
                    </div>
                    <h2 className="font-semibold text-[17px]">{post.name}</h2>
                    <p className="text-sm lg:text-base text-gray-700">{post.price}</p>
                </Link>
            ))}
        </div>
        <div className="text-center my-8">
        <Pagination totalPosts={productsData.length} postsPerPage={postsPerPage} setCurrentPage={setCurrentPage} currentPage={currentPage}/>
        </div>
            </div>
        </section>
    </div>
  )
}

export default Shop