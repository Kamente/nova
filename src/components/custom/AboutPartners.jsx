import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";

const brands = [
  {
    id: 1,
    img: "https://sakata.co.za/wp-content/uploads/2015/08/logosakata.png",
    link:'https://sakata.co.za/'
  },
  {
    id: 2,
    img: "https://www.ragricola.com.br/wp-content/uploads/2023/08/logo-bayer-Cota-Key-Partner.png",
    link:'https://www.vegetables.bayer.com/us/en-us.html/'
  },
  {
    id: 3,
    img: "https://usfarmersandranchers.org/wp-content/uploads/2020/06/corteva-agriscience.png",
    link:'https://www.corteva.com/'
  },
  {
    id: 4,
    img: "https://www.pcb.ub.edu/wp-content/uploads/2022/01/fertinagrobiotech-square.jpg",
    link:'https://fertinagro.com/'
  },
];

function AboutPartners() {
  const carouselRef = useRef(null);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.offsetWidth / 5;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };
  return (
    <>
      <h2 className="text-2xl font-semibold">Our Partners</h2>
      <div className="relative my-6 max-w-[800px] px-5">
        <button
          onClick={() => scroll("left")}
          className="flex absolute left-0 top-1/2 transform -translate-y-1/2 z-10"
        >
          <ChevronLeft />
        </button>
        <div
          ref={carouselRef}
          className="flex items-center gap-4 lg:gap-8 py-8 scroll-smooth overflow-x-auto overflow-hidden"
        >
          {brands.map((brand) => (
              <Link to={brand.link} key={brand.id} className="min-w-40">
                <img src={brand.img} alt="Our partner" />
              </Link>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="flex absolute right-0 top-1/2 transform -translate-y-1/2 z-10"
        >
          <ChevronRight />
        </button>
      </div>
    </>
  );
}

export default AboutPartners;
