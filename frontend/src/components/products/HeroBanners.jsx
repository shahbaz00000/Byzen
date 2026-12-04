
import heroBanner from "../../assets/he.png";

const HeroBanner = () => {
  return (
    <a
      href="#products"
      aria-label="Shop daily essentials"
      className="block aspect-[2/1] w-full overflow-hidden rounded-2xl shadow-sm sm:aspect-[3/1] lg:aspect-[4/1]"
    >
      <img
        src={heroBanner}
        alt="Stock up on daily essentials: fresh fruits, vegetables, eggs and more"
        className="block size-full object-cover object-center"
      />
    </a>
  );
};

export default HeroBanner;
