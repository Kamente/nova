import Breadcrumbs from "@/components/custom/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, Route } from "lucide-react";

function Contact() {
  return (
    <>
      <Breadcrumbs link="Contact" />
      <div className="mt-5 lg:mt-10 mb-24 px-4 lg:px-10">
        <h2 className="text-2xl lg:text-[32px] mb-6 lg:mb-12 font-semibold">Contact</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125999.23931393152!2d36.82773402312083!3d-1.355212205316767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f0d75d524746d%3A0xf6957dfd79986afc!2sLachlan%20Kenya%20Limited!5e0!3m2!1sen!2ske!4v1729371765554!5m2!1sen!2ske"
          width="100%"
          height="300"
          style={{ border: "0" }}
          allowfullscreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <ul className="space-y-5 my-10">
          <li className="flex gap-3 items-start">
            <div className="py-[6px]">
              <Route color="#9ca3af" />
            </div>
            <div>
              <p className="font-semibold mb-2 text-lg">
                Warehouse No, 1, Sunflag Industrial Park
              </p>
              <p className="text-gray-500">
                Mombasa Road, Opposite Hilton Garden Inn, Nairobi.
              </p>
            </div>
          </li>
          <li className="flex gap-3 items-start">
            <div className="py-[6px]">
              <Phone color="#9ca3af" />
            </div>
            <div>
              <p className="font-semibold mb-2 text-lg">
                +254 (0) 722 20 94 74 | Toll-free: 0800 721 498
              </p>
              <p className="text-gray-500">
                Monday to Friday, from 9am to 5pm.
              </p>
            </div>
          </li>
          <li className="flex gap-3 items-start">
            <div className="py-[6px]">
              <Mail color="#9ca3af" />
            </div>
            <div>
              <p className="font-semibold mb-2 text-lg">
                info(at)lachlanafrica.com
              </p>
              <p className="text-gray-500">
                Do you have any queries or questions? Send us an e-mail and we
                will reply to you as soon as possible.
              </p>
            </div>
          </li>
        </ul>
        <form className="bg-[#f4f4f4] p-4 lg:p-10 space-y-5">
          <div>
            <label htmlFor="name">
              Name <span className="text-custom-green">*</span>{" "}
            </label>
            <Input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 mt-2"
            />
          </div>
          <div>
            <label htmlFor="email">
              Email <span className="text-custom-green">*</span>
            </label>
            <Input
              type="email"
              required
              name="email"
              placeholder="Email"
              className="rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 mt-2"
            />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea
              type="text"
              required
              name="message"
              placeholder="Message"
              rows={8}
              className="w-full p-2 px-3 mt-2 focus:outline-none border"
            />
          </div>
          <div className="flex gap-1 items-center">
            <input type="checkbox" required id="checkbox" />
            <label htmlFor="checkbox">
              By submitting this form, you are accepting use of your data in
              accordance to our Privacy Policy.
            </label>
          </div>
          <Button className="bg-custom-green w-full rounded hover:bg-[#609b56] transition-all">
            Send message
          </Button>
        </form>
      </div>
    </>
  );
}

export default Contact;
