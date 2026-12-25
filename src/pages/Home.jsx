import QuickAccessCard from "../components/common/QuickAccessCard";

const quickAccess = [
    { title: "Urdunama", image: "/images/urdunama.png" },
    { title: "Lenny's Podcast", image: "/images/lenny.png" },
    { title: "The Desi VC", image: "/images/desi-vc.png" },
    { title: "Conversations with Tyler", image: "/images/tyler.png" },
    { title: "New York", image: "/images/new-york.png" },
    { title: "Chillnama", image: "/images/chillnama.png" }
];

function Home() {
    return (
        <div className="flex flex-col items-center pt-[87px] max-w-[1185px] w-full bg-[#121212]">

        <div className=" max-w-[1121px] w-full flex flex-col gap-5 ">
            <h1 className="text-xl font-bold text-white">Good Afternoon!</h1>
            <div className="grid grid-cols-3 gap-4 mt-4">
                {quickAccess.map((item, index) => (
                    <QuickAccessCard key={index} title={item.title} image={item.image} />
                ))}
            </div>
        </div>

        </div>
    );
}
export default Home;