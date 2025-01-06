import Breadcrumbs from "@/components/custom/Breadcrumbs";
import { productsData } from "@/lib/productsData";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function findProductByName(productName) {
    return productsData.find(product => product.name === productName);
}
function ShopProduct() {
    const [foundProduct, setFoundProduct] = useState(null);
    const [count, setCount] = useState(1);
    const {product:productName} = useParams();
    useEffect(()=>{
        const product = findProductByName(productName);
        setFoundProduct(product);
    },[])
  return (
    <div>
        <Breadcrumbs link={`Crop Nutrition Products > ${foundProduct?.name}`}/>
        <section className="px-4 lg:px-10 flex flex-col lg:flex-row gap-10 mt-4 lg:mt-8 mb-12 p-5 lg:p-10 border-b">
            <div className="flex-1">
                <div className="flex gap-3 lg:gap-5">
                <ul className="flex flex-col gap-3">
                    <li className="w-16 lg:w-24 h-20 lg:h-28">
                    <img src={foundProduct?.image} alt={foundProduct?.name} className="w-full h-full object-cover"/>
                    </li>
                    <li className="w-16 lg:w-24 h-20 lg:h-28">
                    <img src={foundProduct?.image2} alt={foundProduct?.name} className="w-full h-full object-cover"/>
                    </li>
                </ul>
                <img src={foundProduct?.image} alt={foundProduct?.name} className="w-full"/>
                </div>
            </div>
            <div className="flex-1 text-lg text-gray-500 space-y-2 lg:space-y-4">
                <h2 className="font-semibold text-black text-xl lg:text-4xl">{foundProduct?.name}</h2>
                <p className="text-black font-semibold text-[15px] lg:text-base">{foundProduct?.price}</p>
                <p className="text-[15px] lg:text-lg">{foundProduct?.desc}</p>
                <div className="flex gap-4 items-center">
                    <div className="border flex items-center gap-3 p-2">
                        <button onClick={()=>setCount((prev)=>prev > 1 ? prev - 1 : prev)} className="text-[#757575] size-6 grid place-content-center rounded-full hover:bg-[#f4f4f4]">-</button>
                        <span>{count}</span>
                        <button onClick={()=>setCount((prev)=>prev + 1)} className="text-[#757575] size-6 grid place-content-center rounded-full hover:bg-[#f4f4f4]">+</button>
                    </div>
                    <button className="text-white bg-custom-green px-10 py-2 rounded">Add to cart</button>
                </div>
            </div>
        </section>
        <section className="mt-14">
            <h2 className="font-semibold text-center text-3xl">Similar items</h2>
        </section>
    </div>
  )
}

export default ShopProduct