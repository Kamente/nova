import AboutContent from "@/components/custom/About_content";
import AboutPartners from "@/components/custom/AboutPartners";
import Breadcrumbs from "@/components/custom/Breadcrumbs";
import { useState } from "react";

function About() {
  const [selected, setSelected] = useState(1);
  return (
    <div>
      <Breadcrumbs link="About Us" />
      <section className="mt-5 lg:mt-10 mb-24 px-4 lg:px-10 flex flex-col lg:flex-row gap-10">
        <div className="flex-[3] space-y-6 lg:space-y-12">
          <h2 className="text-2xl lg:text-[32px] font-semibold">About Us</h2>
          <div className="flex flex-col lg:flex-row gap-5">
            <img
              src="https://media.istockphoto.com/id/1078447232/photo/hard-at-work.jpg?s=612x612&w=0&k=20&c=n6ED1fKX--gN70s8GP6kwjbZVjnUZj0dvu9pAhB56Hg="
              alt="about banner"
              className="object-cover max-h-[376px] w-[600px]"
            />
            <p className="text-lg lg:text-3xl lg:w-[calc(100%-620px)] text-gray-500">
            Nova Industries Limited is a leading regional distributor of agro-input solutions based in Nairobi, Kenya – specializing in crop nutrition, crop protection and Seed storage.
            </p>
          </div>
          <div>
            <h2 className="text-2xl lg:text-[28px] font-semibold mb-4 lg:mb-8">
              Quality products & outstanding service
            </h2>
            <div className="space-y-3">
              <p className="text-gray-500 text-lg">
              Established in 1979, our manufacturing firm has been a beacon of excellence in the industry, setting benchmarks in innovation, quality, and customer satisfaction. With over four decades of unwavering commitment to excellence, we've evolved into a distinguished provider of cutting-edge agricultural solutions, specializing in Drying Agents, Foliar Fertilizer and Processed DE.
              </p>
              
            </div>
          </div>
          <div>
            <h3 className="text-custom-green font-semibold text-xl mb-4 lg:mb-8">
              Our Profile
            </h3>
            <div className="flex gap-1">
              <ul className="flex-shrink-0 w-[25%]">
                <li
                  className={`${
                    selected == 1 ? "text-custom-green " : "text-black "
                  }py-2 font-semibold text-lg lg:text-xl border-b hover:text-custom-green cursor-pointer`}
                  onClick={() => setSelected(1)}
                >
                  Who We are
                </li>
                <li
                  className={`${
                    selected == 2 ? "text-custom-green " : "text-black "
                  }py-2 font-semibold text-lg lg:text-xl border-b hover:text-custom-green cursor-pointer`}
                  onClick={() => setSelected(2)}
                >
                  Our Vision
                </li>
                <li
                  className={`${
                    selected == 3 ? "text-custom-green " : "text-black "
                  }py-2 font-semibold text-lg lg:text-xl border-b hover:text-custom-green cursor-pointer`}
                  onClick={() => setSelected(3)}
                >
                  Our Mission
                </li>
                
              </ul>
              <AboutContent selected={selected} />
            </div>
          </div>
          <div><AboutPartners/></div>
        </div>
        <div className="flex-1">
          <h2 className="text-[32px] font-semibold text-center mb-14">
            Awards
          </h2>
          <div>
            <div className="flex flex-col gap-8 pb-8 mb-4 border-b border-black">
              <img
                src="https://lachlankenya.com/wp-content/uploads/2024/02/TOP-100-Logo_KE-01.png"
                alt="award 1"
              />
              <span className="text-[28px] text-center font-semibold">
                Top 100 SME (Class of 2018)
              </span>
            </div>
            <div className="flex flex-col gap-8 pb-8 mb-4 border-b border-black">
              <img
                src="https://lachlankenya.com/wp-content/uploads/2024/02/TOP-100-Logo_KE-01.png"
                alt="award 1"
              />
              <span className="text-[28px] text-center font-semibold">
                Top 100 SME (Class of 2019)
              </span>
            </div>
            <div className="flex flex-col gap-8 pb-8 mb-4 border-b border-black">
              <img
                src="https://lachlankenya.com/wp-content/uploads/2024/02/ERA-Featured-Image.jpg"
                alt="award 2"
              />
              <span className="text-[28px] text-center font-semibold">
                Avocado Society of Kenya.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
