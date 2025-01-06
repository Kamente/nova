import Hero from "@/components/custom/Hero";
import { ShoppingCart } from "lucide-react";
import map from "../assets/map.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import cockroachImage from '../assets/Diatomaceous Earth.jpg';
import termitesImage from '../assets/termites.jpg';
import protectionImage from '@/assets/191919.jpg';
import tanImage from '@/assets/tan.png';
import storageImage from '@/assets/202020.jpg';
import nutritionimage from '@/assets/crop-nutrition.jpg';
import blueImage from '@/assets/BlueCross.jpg';
import novaxImage from '@/assets/Novax3.jpg';
import novazebImage from '@/assets/Novazeb.jpg';
import blueshowImage from '@/assets/storage.png';
import novaxshowImage from '@/assets/some-vegetables-basket-sunlight.jpg';
import novazebshowImage from '@/assets/novazrbshow.jpg';
import agromistImage from '@/assets/Greenman.jpg';
import protectImage from '@/assets/crop-protection.jpg';

const images = [
  {
    image1: blueImage,
    image2: blueshowImage,
    name: "Super Blue Cross"
  },
  {
    image1: novaxImage,
    image2: novaxshowImage,
    name: "Novax"
  },
  {
    image1: novazebImage,
    image2: novazebshowImage,
    name: "Novazeb"
  },
  {
    image1: cockroachImage,
    image2: termitesImage,
    name: "Diatomaceous Earth"
  },
  {
    image1: protectionImage,
    image2: nutritionimage,
    name: "Tripple 19"
  },
  {
    image1: storageImage,
    image2: protectImage,
    name: "Tripple 20"
  },
  {
    image1: agromistImage,
    image2: tanImage,
    name: "Greenman"
  },
];

function Home() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  return (
    <div className="">
      <Hero />
      {/* in demand section */}
      <section className="mt-5 mb-8 lg:mt-14 lg:mb-20">
        <h2 className="font-semibold text-2xl lg:text-[32px] text-center">In-demand</h2>
        <div className="flex overflow-x-auto px-4 lg:grid lg:grid-cols-3 gap-3 lg:px-10 my-8 lg:my-14">
          {images.map((item, index) => (
            <Link
              to={`/product/Product-${index + 1}`}
              className="min-w-[162px]"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              key={index}
            >
              <div className="relative">
                <img
                  src={hoveredIndex === index ? item.image2 : item.image1}
                  alt=""
                  className="object-cover h-full aspect-square"
                />
                <div className="absolute bottom-3 right-3 size-8 rounded-full bg-white grid place-content-center">
                  <ShoppingCart size={18} />
                </div>
              </div>
              <div className="flex flex-col text-center">
                <span className="font-semibold text-sm lg:text-base">{item.name}</span>
                <span className="text-sm lg:text-base">KSHs 500.00</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <hr />
      {/* location */}
      <section className="grid grid-cols-1 md:grid-cols-2 my-16">
        <div className="image-container !h-[240px] lg:!h-[400px]">
          <img
            src="https://img.freepik.com/free-photo/side-view-smiley-women-working-together_23-2149894738.jpg?t=st=1733786188~exp=1733789788~hmac=c8b088785a68149d06b03096c79afd9a315592e13131fe549d9819092decab54&w=740"
            alt="Example"
            className="image"
          />
          <div className="text lg:!text-left !w-[90%]">
            <h2 className="font-semibold text-2xl lg:text-3xl mb-6">Talk to us</h2>
            <p className="text-lg lg:text-[22px] md:w-[70%]">
              Take advantage of our highly skilled Expert for free farming advice.
            </p>
          </div>
        </div>
        <div className="image-container !h-[240px] lg:!h-[400px]">
          <img src={map} alt="Example" className="image" />
          <div className="text !text-black lg:!text-left !w-[90%]">
            <h2 className="font-semibold text-2xl lg:text-3xl mb-6">
              Locate a distributor
            </h2>
            <p className="text-lg lg:text-[22px] md:w-[70%]">
              We have distributors of Nova products located all across the
              country.
            </p>
          </div>
          <div className="overlay2"></div>
        </div>
      </section>
      <hr />
      {/* newsletter */}
      <section className="mt-10 mb-14 lg:mt-14 lg:mb-24 px-4 lg:px-10">
        <h2 className="font-semibold text-2xl lg:text-4xl text-center mb-10 lg:mb-14">Newsletter</h2>
        <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-5 md:gap-10">
          <Link to='/articles/Optimizing Avocado production in Kenya'
          className="flex-shrink-0 w-full md:flex-shrink md:w-auto"
          >
            <img
              src="https://www.palmers.co.nz/cdn/shop/products/Hass-avocado.jpg?v=1630198975"
              alt="avocado tree"
              className="h-[230px] lg:h-[248px] w-full object-cover"
            />
            <div>
              <h2 className="text-xl lg:text-2xl font-semibold my-3 lg:mt-5 lg:mb-4 hover:text-custom-green">
                Optimizing Avocado production in Kenya
              </h2>
              <p className="text-gray-500 text-base">
                Despite increased production and growth in terms of acreage over
                the last decade, avocado sustainable production still faces
                numerous challenges
              </p>
            </div>
          </Link>
          <Link to='/articles/Controlling False Codling Moth(FCM)' className="flex-shrink-0 w-[90vw] md:flex-shrink md:w-auto">
            <img
              src="https://img.freepik.com/free-photo/asphodel-long-horned-beetle-agapanthia-asphodeli-resting-leaf_181624-981.jpg?t=st=1733787869~exp=1733791469~hmac=96594c2c5bc1da973dcc76e6f6e375dc5db2fee9baa71936d54108053a511776&w=740"
              alt="false codling moth"
              className="h-[230px] lg:h-[248px] w-full object-cover"
            />
            <div>
              <h2 className="text-xl lg:text-2xl font-semibold my-3 lg:mt-5 lg:mb-4 hover:text-custom-green">
                Effective Control of Weevils
              </h2>
              <p className="text-gray-500 text-base">
              Super Blue Cross Dust is a highly effective insecticide for weevils and larger grain borers that threaten stored grains like maize and beans. It contains 2% Malathion and 0.2% Pyrethrins for long-lasting protection....
              </p>
            </div>
          </Link>
          <Link to='/articles/Secure your yield and crop quality with Huwa-San TR-50' className="flex-shrink-0 w-[90vw] md:flex-shrink md:w-auto">
            <img
              src="https://img.freepik.com/free-photo/funny-curious-cow-looking-camera-while-other-cows-eating-hay-background-cattle-farm_342744-895.jpg?t=st=1733787927~exp=1733791527~hmac=9fd163320e6dca49abe8ed74d37220ca0d0113730ae0ed46573c3442f2be6448&w=740"
              alt="huwa san tr50"
              className="h-[230px] lg:h-[248px] w-full object-cover"
            />
            <div>
              <h2 className="text-xl lg:text-2xl font-semibold my-3 lg:mt-5 lg:mb-4 hover:text-custom-green">
                Increase your leather quality with Greenman
              </h2>
              <p className="text-gray-500 text-base">
              Diatomite has a high absorptive capacity, which helps control moisture levels in silage. By absorbing excess moisture, it can prevent the growth of mold and spoilage, thereby enhancing the quality and ....
              </p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
