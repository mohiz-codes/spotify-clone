function QuickAccessCard({ title, image }) {
    return (
        <div className="flex items-center max-w-[357.6px] w-full bg-[#282828]" >
            <img src={image} alt={title} />
            <span className="text-white text-[15px] font-bold">{title}</span>
        </div>
    )
}

export default QuickAccessCard;