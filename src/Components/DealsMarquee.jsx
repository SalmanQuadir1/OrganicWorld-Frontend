const DealsMarquee = () => {
    const offers = [
        { text: "EID DEALS", color: "bg-red-500" },
        { text: "RAMADAN SPECIAL", color: "bg-blue-500" },
        { text: "SUMMER SALE", color: "bg-green-500" },
        { text: "100% Pure", color: "bg-yellow-400 text-black" },
        { text: "FREE SHIPPING", color: "bg-purple-500" },
        { text: "LIMITED TIME OFFER", color: "bg-pink-500" },
    ];

    return (
        <div className="bg-black py-3 overflow-hidden">
            <div className="flex animate-marquee space-x-8">
                {offers.map((offer, index) => (
                    <div
                        key={index}
                        className={`relative px-5 py-2 text-white font-bold text-xs uppercase shadow-md ${offer.color} tag-shape`}
                    >
                        {/* Hole */}
                        {/* <div className="absolute top-2 left-2 w-3 h-3 bg-white border border-gray-300 rounded-full"></div> */}
                        {/* String */}
                        <div className="absolute top-0 left-3 w-0.5 h-4 bg-gray-300"></div>

                        {offer.text}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DealsMarquee;
