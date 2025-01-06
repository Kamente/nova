import Breadcrumbs from "@/components/custom/Breadcrumbs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Logo from "../assets/Nova_Logo.png"

function Careers() {
  return (
    <div>
        <Breadcrumbs link="Jobs"/>
        <section className="mt-5 lg:mt-10 mb-24 px-4 lg:px-10">
        <h2 className="text-2xl lg:text-[32px] mb-6 lg:mb-12 font-semibold">Jobs</h2>
        <div>
            <div className="bg-[#eeeeee] p-4 space-y-3">
                <div className="flex flex-col lg:flex-row gap-4">
                    <Input placeholder="Keywords" className="rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 "/>
                    <Input placeholder="Location" className="rounded-none focus-visible:ring-0 focus-visible:ring-offset-0"/>
                </div>
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    <div className="lg:col-start-2 flex gap-1 items-center">
                    <input type="checkbox" id="checkbox" />
                    <label htmlFor="checkbox" className="text-gray-500">Remote positions only</label>
                    </div>
                </div>
                <Button className="bg-custom-green w-full rounded-none hover:bg-[#609b56] transition-all">Search jobs</Button>
            </div>
            <ul className="flex flex-wrap border-t border-b">
                <li className="flex p-3 py-2 border-r gap-1 items-center">
                <input type="checkbox" defaultChecked id="freelance" />
                <label htmlFor="freelance" className="text-gray-500">Freelance</label>
                </li>
                <li className="flex p-3 py-2 border-r gap-1 items-center">
                <input type="checkbox" defaultChecked id="full" />
                <label htmlFor="full" className="text-gray-500">Full Time</label>
                </li>
                <li className="flex p-3 py-2 border-r gap-1 items-center">
                <input type="checkbox" defaultChecked id="intern" />
                <label htmlFor="intern" className="text-gray-500">Internship</label>
                </li>
                <li className="flex p-3 py-2 border-r gap-1 items-center">
                <input type="checkbox" defaultChecked id="part" />
                <label htmlFor="part" className="text-gray-500">Part Time</label>
                </li>
                <li className="flex p-3 py-2 gap-1 items-center">
                <input type="checkbox" defaultChecked id="temp" />
                <label htmlFor="temp" className="text-gray-500">Temporary</label>
                </li>
            </ul>
            <div className="border-b py-2 flex justify-end">
                <span className="text-custom-green">RSS</span>
            </div>
            <ul>
                <li className="flex justify-between items-baseline lg:items-center py-3 border-b">
                    <div className="flex items-center gap-3">
                        <img src={Logo} alt="logo" className="hidden lg:block size-12 object-cover" />
                        <span className="font-semibold text-base lg:text-lg">Line Manager - Crop Protection</span>
                    </div>
                    <span className="hidden lg:block text-gray-400">Kenya</span>
                    <div className="flex flex-col text-right">
                    <span className="text-gray-400 text-sm lg:hidden">Kenya</span>
                        <span className="text-custom-green text-sm lg:text-lg font-semibold">Full Time</span>
                    <span className="text-gray-400 text-sm lg:text-base">Posted 8 months ago</span>
                    </div>
                </li>
            </ul>
        </div>
        </section>
    </div>
  )
}

export default Careers