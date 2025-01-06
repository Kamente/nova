import Breadcrumbs from "@/components/custom/Breadcrumbs"
import OrderInfoContent from "@/components/custom/OrderInfoContent";
import { useState } from "react";

function OrderInfo() {
  const [selected, setSelected] = useState(1);
  return (
    <div>
        <Breadcrumbs link={`${selected == 1 ? 'Delivery':selected == 2 ? 'Order tracking' :selected == 3 ? 'Exchange & returns': 'Terms and conditions'}`} />
        <section className="px-10 mt-10 mb-24">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-[3]">
        <h2 className="text-[32px] mb-14 font-semibold">{`${selected == 1 ? 'Delivery':selected == 2 ? 'Order tracking' :selected == 3 ? 'Exchange & returns': 'Terms and conditions'}`}</h2>
        <OrderInfoContent selected={selected}/>
          </div>
          <aside className="flex-1">
            <ul className="space-y-4">
              <li className={`border-l ${selected == 1 ? 'text-custom-green border-custom-green ':'text-gray-800 border-l-transparent '}px-2 py-1 text-[17px] font-semibold cursor-pointer transition hover:text-custom-green hover:border-custom-green`} onClick={()=>setSelected(1)}>Delivery</li>
              <li className={`border-l ${selected == 2 ? 'text-custom-green border-custom-green ':'text-gray-800 border-l-transparent '}px-2 py-1 text-[17px] font-semibold cursor-pointer transition hover:text-custom-green hover:border-custom-green`} onClick={()=>setSelected(2)}>Order tracking</li>
              <li className={`border-l ${selected == 3 ? 'text-custom-green border-custom-green ':'text-gray-800 border-l-transparent '}px-2 py-1 text-[17px] font-semibold cursor-pointer transition hover:text-custom-green hover:border-custom-green`} onClick={()=>setSelected(3)}>Exchange & returns</li>
              <li className={`border-l ${selected == 4 ? 'text-custom-green border-custom-green ':'text-gray-800 border-l-transparent '}px-2 py-1 text-[17px] font-semibold cursor-pointer transition hover:text-custom-green hover:border-custom-green`} onClick={()=>setSelected(4)}>Terms and conditions</li>
            </ul>
          </aside>
        </div>
        </section>
    </div>
  )
}

export default OrderInfo