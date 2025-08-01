import Banner from "../Components/Banner";
import DealsMarquee from "../Components/DealsMarquee";
import ProductCard from "../Components/ProductCard";

const products = [
    { id: 1, name: "Cashew", price: 199, tagline: "Get Free Shipping", image: "/cashews.png" },
    { id: 2, name: "Mix Dryfruit", price: 499, tagline: "Get Free Shipping", image: "/nuts.jpg" },
    { id: 3, name: "Mix Dryfruit", price: 499, tagline: "Get Free Shipping", image: "/banner2.png" },
    { id: 4, name: "Cashew", price: 199, tagline: "Get Free Shipping", image: "/productimages/p1.png" },
    { id: 5, name: "Mix Dryfruit", price: 499, tagline: "Get Free Shipping", image: "/productimages/p2.png" },
    { id: 6, name: "Mix Dryfruit", price: 499, tagline: "Get Free Shipping", image: "/productimages/p3.png" },
];

const Home = () => {
    return (
        <div className="pt-2">
            <Banner />
            <DealsMarquee />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
                {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
};

export default Home;
