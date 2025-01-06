import Breadcrumbs from "@/components/custom/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Checkout() {
  return (
    <div>
      <Breadcrumbs link="Checkout" />
      <section className="px-4 lg:px-10 mt-5 lg:mt-10 mb-24">
        <h2 className="text-2xl lg:text-[32px] mb-6 lg:mb-14 font-semibold">Checkout</h2>
        <span className="block mb-6 lg:mb-12">
          Have a coupon?{" "}
          <span className="text-custom-green">
            Click here to enter your code
          </span>{" "}
        </span>
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:flex-[3] space-y-5">
            <div className="flex gap-10">
              <div className="space-y-2 w-full">
                <label htmlFor="firstName">
                  First Name <span className="text-gray-400">*</span>{" "}
                </label>
                <Input className="w-full" required name="firstName" />
              </div>
              <div className="space-y-2 w-full">
                <label htmlFor="lastName">
                  Last Name <span className="text-gray-400">*</span>{" "}
                </label>
                <Input className="w-full" required name="lastName" />
              </div>
            </div>
            <div className="space-y-2 w-full">
              <label htmlFor="companyName">Company name (optional)</label>
              <Input className="w-full" required name="companyName" />
            </div>
            <div className="space-y-2">
              <p>
                Country / Region <span className="text-gray-400">*</span>
              </p>
              <p className="font-bold text-gray-500">Kenya</p>
            </div>
            <div className="space-y-2 w-full">
              <label htmlFor="address">
                Street address <span className="text-gray-400">*</span>
              </label>
              <Input
                className="w-full"
                required
                name="address"
                placeholder="House number and street name"
              />
              <Input
                className="w-full"
                name="address"
                placeholder="Apartment, suite, unit, etc. (optional)"
              />
            </div>
            <div className="space-y-2 w-full">
              <label htmlFor="town">
                Town / City <span className="text-gray-400">*</span>
              </label>
              <Input className="w-full" required name="town" />
            </div>
            <div className="space-y-2 w-full">
              <label htmlFor="state">
                State / County <span className="text-gray-400">*</span>
              </label>
              <Input
                className="w-full"
                required
                name="state"
                placeholder="Nairobi County"
              />
            </div>
            <div className="space-y-2 w-full">
              <label htmlFor="postCode">
                Postcode / ZIP <span className="text-gray-400">*</span>
              </label>
              <Input className="w-full" required name="postCode" />
            </div>
            <div className="space-y-2 w-full">
              <label htmlFor="phone">
                Phone <span className="text-gray-400">*</span>
              </label>
              <Input className="w-full" required name="phone" />
            </div>
            <div className="space-y-2 w-full">
              <label htmlFor="email">
                Email address <span className="text-gray-400">*</span>
              </label>
              <Input className="w-full" required name="email" />
            </div>
            <div className="flex gap-1 items-center">
              <input
                type="checkbox"
                defaultChecked
                name="subscribe"
                id="subscribe"
              />
              <label htmlFor="subscribe">Subscribe to our newsletter</label>
            </div>
            <div className="flex gap-1 items-center">
              <input type="checkbox" name="subscribe" id="subscribe" />
              <label htmlFor="subscribe">Ship to a different address?</label>
            </div>
            <div className="space-y-2">
              <label htmlFor="order">Order notes (optional)</label>
              <textarea
                name="order"
                id="order"
                rows={3}
                className="w-full p-2 border focus:outline-none"
                placeholder="Notes about your order, e.g. special notes for delivery."
              />
            </div>
          </div>
          <div className="lg:flex-1 h-fit bg-[#f4f4f4] p-5 text-[#757575] text-[17px] space-y-4">
            <h2 className="font-semibold text-2xl text-black">Your order</h2>
            <div className="space-y-2">
              <ul>
                <li className="py-2 border-b">
                  <p>Albion - 1L x 1</p>
                  <p>KSHs 2,481.00</p>
                </li>
                <li className="py-2 border-b">
                  <p>All Seasons Evergreen - 500g x 1</p>
                  <p>KSHs 826.40</p>
                </li>
              </ul>
              <div className="border-b py-2">
                <p>Subtotal</p>
                <p className="text-black">KSHs 3,307.40</p>
              </div>
              <div className="border-b py-2">
                <p>Shipping</p>
                <p className="text-black">Flat rate: KSHs 100.00</p>
              </div>
              <div className="border-b py-2">
                <p>Surcharge Fee</p>
                <p className="text-black">KSHs 0.00</p>
              </div>
              <div className="border-b py-2">
                <p>VAT</p>
                <p className="text-black">KSHs 545.18</p>
              </div>
              <div className="border-b py-2">
                <p>Total</p>
                <p className="font-semibold text-2xl text-black">
                  KSHs 3,952.58
                </p>
              </div>
              <div className="py-2">
                <h3 className="text-black">
                  Pesapal (Mobile Money & Card payments)
                </h3>
                <ul className="flex mb-4 gap-1">
                  <li>
                    <img
                      src="http://payments.pesapal.com/images/pesapal/mpesa.png"
                      alt=""
                      className="max-h-[22px] max-w-[33px]"
                    />
                  </li>
                  <li>
                    <img
                      src="http://payments.pesapal.com/images/pesapal/airtel.png"
                      alt=""
                      className="max-h-[22px] max-w-[33px]"
                    />
                  </li>
                  <li>
                    <img
                      src="http://payments.pesapal.com/images/pesapal/mvisal.png"
                      alt=""
                      className="max-h-[22px] max-w-[33px]"
                    />
                  </li>
                  <li>
                    <img
                      src="http://payments.pesapal.com/images/pesapal/ewallet.png"
                      alt=""
                      className="max-h-[22px] max-w-[33px]"
                    />
                  </li>
                </ul>
                <div className="space-y-4">
                  <p>
                    Pay using PesaPal Gateway, you can pay by either
                    credit/debit card or use mobile money payment option such as
                    Mpesa, AirtelMoney, MTN Money…
                  </p>
                  <p>
                    Your personal data will be used to process your order,
                    support your experience throughout this website, and for
                    other purposes described in our{" "}
                    <span className="text-custom-green">privacy policy</span>.
                  </p>
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <input type="checkbox" name="terms" id="terms" />
                <label htmlFor="terms" className="leading-tight">
                  {" "}
                  I have read and agree to the website{" "}
                  <span className="text-custom-green">
                    terms and conditions
                  </span>{" "}
                  *
                </label>
              </div>
            </div>
              <Button className="bg-custom-green w-full rounded hover:bg-[#5d9e54]">
                Place order
              </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Checkout;
