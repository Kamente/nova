import { Link } from "react-router-dom";
import cropProtectionImage from '@/assets/crop-protection.jpg';
import cropNutritionImage from '@/assets/crop-nutrition.jpg';
import seedsImage from '@/assets/storage.png';
import tanningAgentsImage from '@/assets/tan.png';

function Hero() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4">
      <Link to='/category/products/all-products' className="image-container">
        <img src={cropProtectionImage} alt="Crop Protection" className="image" />
        <div className="text">
          <h2 className="font-semibold text-2xl">Crop Protection</h2>
          <p className="text-base">
            Insects, diseases, and weeds not only impact crop yields but also affect the quality of the produce, leading to economic losses for farmers and potential food shortages.
          </p>
        </div>
        <div className="overlay"></div>
      </Link>
      
      <Link to='/category/products/all-products' className="image-container">
        <img src={cropNutritionImage} alt="Crop Nutrition" className="image" />
        <div className="text">
          <h2 className="font-semibold text-2xl">Crop Nutrition</h2>
          <p className="text-base">
            Involves the strategic application of essential nutrients to optimize plant growth while preserving soil health and environmental quality.
          </p>
        </div>
        <div className="overlay"></div>
      </Link>
      
      <Link to='/category/products/all-products' className="image-container">
        <img src={seedsImage} alt="Storage" className="image" />
        <div className="text">
          <h2 className="font-semibold text-2xl">Storage</h2>
          <p className="text-base">
            Seed storage and preservation are critical to ensuring the availability of high-quality planting materials that can support sustainable agricultural productivity.
          </p>
        </div>
        <div className="overlay"></div>
      </Link>
      
      <Link to='/category/products/all-products' className="image-container">
        <img src={tanningAgentsImage} alt="Tanning Agents" className="image" />
        <div className="text">
          <h2 className="font-semibold text-2xl">Tanning Agents</h2>
          <p className="text-base">
            Essential Products in the process of preserving animal hides and transforming them into durable, usable materials such as leather.
          </p>
        </div>
        <div className="overlay"></div>
      </Link>
    </div>
  );
}

export default Hero;