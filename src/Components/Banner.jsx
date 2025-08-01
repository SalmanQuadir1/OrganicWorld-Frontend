import { useState, useEffect } from "react";

const banners = [
    { id: 1, img: "/banner1.png", text: "Fresh Organic Dry Fruits Delivered Daily" },
    { id: 2, img: "/banner2.png", text: "Premium Cashews for Every Occasion" },
    { id: 3, img: "/banner3.png", text: "Healthy Snacking Starts Here" },
    { id: 4, img: "/banner4.png", text: "100% Natural Products, Farm Fresh" },
    { id: 5, img: "/cashews.png", text: "Handpicked Cashews at Best Prices" },
    { id: 6, img: "/dryfruit.jpg", text: "Celebrate Festivals with Organic Dry Fruits" },
];

const Banner = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-slide every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
    };

    return (
        <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden">
            {/* Slides Wrapper */}
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {banners.map((banner) => (
                    <div
                        key={banner.id}
                        className="w-full flex-shrink-0 h-[300px] md:h-[450px] bg-black relative"
                    >
                        <img
                            src={banner.img}
                            alt="Promo"
                            className="w-full h-full object-cover object-center"
                        />

                        {/* Centered Text */}
                        <div className="absolute inset-0 flex items-center justify-center">

                            <h2 className="text-white text-xl md:text-4xl font-bold bg-black/50 px-4 py-2 rounded-lg">
                                {banner.text}
                            </h2>
                        </div>
                    </div>
                ))}
            </div>

            {/* Prev Button */}
            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded-full hover:bg-black"
            >
                ‹
            </button>

            {/* Next Button */}
            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black/50 text-white px-3 py-1 rounded-full hover:bg-black"
            >
                ›
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 w-full flex justify-center space-x-2">
                {banners.map((_, index) => (
                    <div
                        key={index}
                        className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-white" : "bg-gray-400"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Banner;
