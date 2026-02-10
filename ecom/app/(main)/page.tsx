import HeroSlider from "@/shared/hero/hero";

export default function Home() {
  const heroSlides = [
    {
      id: 1,
      title: "Summer Collection",
      subtitle: "30% off on all items",
      backgroundImage: "/images/slide1.jpg",
      buttonText: "Shop Now",
      buttonLink: "/products",
    },
    {
      id: 2,
      title: "New Arrivals",
      subtitle: "Explore the latest trends",
      backgroundImage: "/images/slide2.jpg",
      buttonText: "Explore",
      buttonLink: "/new",
    },
    {
      id: 3,
      title: "Exclusive Deals",
      subtitle: "Limited time only",
      backgroundImage: "/images/slide3.jpg",
      buttonText: "Grab Now",
      buttonLink: "/deals",
    },
  ];
  return (
    <div>
      <div>
        <HeroSlider 
        slides={heroSlides}
        autoplay={true}
        autoplayInterval={5000}
        height="h-96"
      />
      </div>
    </div>
  );
}
