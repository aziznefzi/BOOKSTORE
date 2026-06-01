import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 1,
    slidesToSlide: 1
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1
  }
};

const slidesData = [
  {
    image: '/img_1.jpg',
    tag: 'NEW ARRIVALS',
    title: 'Discover Your Next Great Adventure',
    subtitle: 'Explore our handpicked curation of best-selling novels, memoirs, and literature masterpieces.',
    cta: 'Browse Collection'
  },
  {
    image: '/img_2.jpg',
    tag: 'LIMITED DEAL',
    title: 'Expand Your Creative Mind',
    subtitle: 'Get up to 50% off on award-winning educational, technical, and artistic guides this week.',
    cta: 'View Offers'
  },
  {
    image: '/img_3.jpg',
    tag: 'SPECIAL OFFER',
    title: 'The Perfect Read Awaits You',
    subtitle: 'Immerse yourself in gripping thrillers, heart-warming romances, and rich historical dramas.',
    cta: 'Explore Now'
  }
];

function Hero({ deviceType = "desktop" }) {
  return (
    <div className="relative px-6 md:px-12 lg:px-24 xl:px-32 mt-6">
      <div className="overflow-hidden rounded-3xl shadow-xl shadow-indigo-500/5 dark:shadow-black/40 border border-gray-100 dark:border-gray-800/40">
        <Carousel
          swipeable={true}
          draggable={true}
          showDots={true}
          responsive={responsive}
          ssr={true}
          infinite={true}
          autoPlay={deviceType !== "mobile"}
          autoPlaySpeed={5000} // Relaxed autoplayspeed for better reading
          keyBoardControl={true}
          customTransition="transform 600ms cubic-bezier(0.4, 0, 0.2, 1)"
          transitionDuration={600}
          containerClass="carousel-container"
          removeArrowOnDeviceType={["tablet", "mobile"]}
          deviceType={deviceType}
          dotListClass="custom-dot-list-style !bottom-6"
          itemClass="carousel-item-padding-0"
        >
          {slidesData.map((slide, idx) => (
            <div key={idx} className="relative w-full h-[50vh] sm:h-[60vh] md:h-[65vh] lg:h-[70vh] min-h-[350px]">
              {/* Slide Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
              
              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
              
              {/* Premium Floating Typography & CTA */}
              <div className="absolute inset-0 flex flex-col justify-center items-start px-8 sm:px-16 md:px-24 max-w-2xl text-white">
                <span className="inline-block px-3 py-1 mb-4 text-[10px] sm:text-xs font-black tracking-widest bg-indigo-500/90 text-white rounded-full uppercase">
                  {slide.tag}
                </span>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4 text-white drop-shadow-sm">
                  {slide.title}
                </h1>
                
                <p className="text-sm sm:text-base text-gray-300 mb-8 leading-relaxed font-medium drop-shadow-sm">
                  {slide.subtitle}
                </p>
                
                <button
                  onClick={() => {
                    const el = document.getElementById('featured-section') || window;
                    el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 font-semibold text-white bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 rounded-xl shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.02]"
                >
                  {slide.cta}
                </button>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
}

export default Hero;