/* eslint-disable react/prop-types */

import { Button } from "../ui/button"
import { Input } from "../ui/input"

function OrderInfoContent({selected}) {
  return (
    <div>
        {
            selected == 1?
            <div>
                <h2 className="text-[32px] mb-8 font-semibold">Delivery methods and charges</h2>
                <div className="text-[#757575] text-[17px]">
                    <p>1. Delivery in Nairobi</p>
                    <ol className="list-decimal list-inside pl-5">
                        <li>Flat rate delivery for orders made Monday - Friday before noon. Surcharge applied at checkout.</li>
                        <li>Flat rate delivery for orders made after noon from Monday to Thursday. Surcharge applied at checkout.</li>
                        <li>Flat rate next working day delivery for orders made after noon on Friday and all day on weekends. Surcharge applied at checkout.</li>
                    </ol>
                </div>
                <div className="text-[#757575]">
                    <p>2. Delivery out of Nairobi</p>
                    <ol className="list-decimal list-inside pl-5">
                        <li>Next-day delivery through G4S to the customer&apos;s location. Surcharge applied at checkout.</li>
                    </ol>
                </div>
            </div>
            : selected == 2?
            <div className="bg-[#f4f4f4] p-10 space-y-6">
                <p className="text-[#757575] text-[17px]">
                To track your order please enter your Order ID in the box below and press the &quot;Track&quot; button. This was given to you on your receipt and in the confirmation email you should have received.
                </p>
                <div className="space-y-2 text-[17px]">
                    <label htmlFor="orderId">Order ID</label>
                    <Input id='orderId' name='orderId' required placeholder="Found in your order confirmation email." className="placeholder:text-gray-400 placeholder:text-[17px] rounded-none focus-visible:ring-0 focus-visible:ring-offset-0"/>
                </div>
                <div className="space-y-2 text-[17px]">
                    <label htmlFor="email">Billing email</label>
                    <Input id='email' name='email' required placeholder="Email you used during checkout" className="placeholder:text-gray-400 placeholder:text-[17px] rounded-none focus-visible:ring-0 focus-visible:ring-offset-0"/>
                </div>
                <Button className="bg-custom-green rounded font-semibold hover:bg-[#5d9e54]">Track</Button>
            </div>
            : selected == 3?
            <div className="text-[#757575] text-[17px] space-y-5">
                <p>Thank you for shopping at Lachlan Kenya Limited&apos;s online webshop. We strive to provide you with the best products and customer service. If you are not entirely satisfied with your purchase, we&apos;re here to help.</p>
                <div>
                    <h2 className="text-custom-green font-semibold text-xl mb-4">Exchanges</h2>
                    <ul className="list-disc list-inside pl-1">
                        <li>We offer exchanges on products within 7 days of the original purchase date.</li>
                        <li>To be eligible for an exchange, your item must be unused, in the same condition that you received it, and in its original packagi</li>
                        <li>Please contact our customer service team at info(at)lachlanafrica.com to initiate the exchange process. Kindly provide your order number and details of the item you wish to exchange.</li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-custom-green font-semibold text-xl mb-4">Returns</h2>
                    <ul className="list-disc list-inside pl-1">
                        <li>We accept returns on products within 7 days of the original purchase date.</li>
                        <li>To be eligible for a return, your item must be unused, in the same condition that you received it, and in its original packaging.</li>
                        <li>Returns are subject to a restocking fee of 50% of the original purchase price.</li>
                    </ul>
                </div>
                <div>
                <h2 className="text-custom-green font-semibold text-xl mb-4">Exceptions</h2>
                <p>Certain items such as perishable goods, hazardous materials, and special order items may not be eligible for exchanges or returns. Please contact our customer service team for further assistance.</p>
                </div>
            </div>
            : selected == 4?
            <div className="text-[#757575] text-[17px] space-y-5">
                <p>These Terms and Conditions (“Terms”) govern your use of the Lachlan Kenya Limited online webshop (“Webshop”) operated by Lachlan Kenya Limited (“Lachlan Kenya”, “we”, “us”, or “our”). By accessing or using the Webshop, you agree to comply with these Terms. If you disagree with any part of the Terms, you may not access the Webshop.</p>
                <div>
                    <h2 className="text-gray-500 font-semibold text-lg mb-4">1. Use the Webshop:</h2>
                    <ul className="list-disc list-inside pl-1">
                        <li>You must be at least 18 years old to use the Webshop.</li>
                        <li>You agree to provide accurate and complete information when making purchases through the Webshop.</li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-gray-500 font-semibold text-lg mb-4">2. Product Information:</h2>
                    <ul className="list-disc list-inside pl-1">
                        <li>We strive to provide accurate descriptions and images of our products; however, we do not guarantee that the information provided is error-free, complete, or current.</li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-gray-500 font-semibold text-lg mb-4">3. Pricing and Payment:</h2>
                    <ul className="list-disc list-inside pl-1">
                        <li>All prices displayed on the Webshop are in Kenya Shillings and are subject to change without notice.</li>
                        <li>Payment for purchases made through the Webshop must be made using one of the accepted payment methods.</li>
                    </ul>
                </div>
                <p>If you have any questions about these Terms, please contact us at info(at)lachlanafrica.com</p>
                <p>Thank you for shopping at Lachlan Kenya Limited.</p>
                
            </div>
            : null
        }
    </div>
  )
}

export default OrderInfoContent