function Header() {
    return (
        <header className = "bg-[#043873] text-white">
            <div className=" max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className=" text-xl font-bold">
                    whitespace
                </div>
                <nav className="hidden md:flex gap-8 text-sm">
                    <a href="#">Products</a>
                    <a href="#">Solutions</a>
                    <a href="#">resources</a>
                    <a href="#">Pricing</a>
                </nav>
                <div className="flex gap-4">
                    <button className="bg-[#FFE492] text-black px-4 py-2 rounded-md text-sm">
                        login
                    </button>
                    <button className="bg-[#4F9CF9] px-4 py-2 rounded-md text-sm">
                        Try Whitepace free
                    </button>
                </div>
            </div>
        </header>
    )
}
export default Header