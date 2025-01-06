import { useEffect, useState } from "react"
import Pagination from "../components/custom/Pagination";
import { productsData } from "@/lib/productsData";
import { Link, useParams } from "react-router-dom";

function findProductByName(productName) {
    return productsData.filter(product => product.cat === productName);
}

function Products() {
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 7;
    const [foundProduct, setFoundProduct] = useState(null);
    const {category:categoryName} = useParams();
    useEffect(() => {
        if (typeof categoryName === 'string' && categoryName !== 'all-products') {
            const products = findProductByName(categoryName);
            setFoundProduct(products);
        } else {
            const indexOfLastPost = currentPage * postsPerPage;
            const indexOfFirstPost = indexOfLastPost - postsPerPage;
            setFoundProduct(productsData.slice(indexOfFirstPost, indexOfLastPost));
        }
    }, [categoryName, currentPage, postsPerPage, productsData]);
  return (
    <div className="px-4 lg:px-10">
        <h1 className="text-xl lg:text-3xl font-semibold my-6 lg:my-14">{`Category: ${typeof categoryName === 'string' && categoryName !== 'all-products' ? categoryName : 'Products'}`}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {foundProduct?.map((post) => (
                <Link to={`/${post.name}`} key={post.id} className="space-y-4">
                    <div className="product relative max-h-[423px] lg:h-[373px]">
                    <div className="productOverlay"></div>
                    <img src={post.image} alt="article image" className="h-full w-full object-cover "/>
                    </div>
                    <h2 className="font-semibold text-xl lg:text-[22px]">{post.name}</h2>
                    <p className="text-gray-500 text-base lg:text-[17px]">{post.desc}</p>
                </Link>
            ))}
        </div>
        <div className="text-center my-8">
        <Pagination totalPosts={productsData.length} postsPerPage={postsPerPage} setCurrentPage={setCurrentPage} currentPage={currentPage}/>
        </div>
    </div>
  )
}

export default Products