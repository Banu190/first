function Hero() {
    return (
        <section className="bg-[#043873] text-white py-20">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                        Get More Done with whitepace
                    </h1>
                    <p className="text-blue-100 text-base leading-7 mb-8 max-w-xl">
                        Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks
                    </p>
                    <button className="bg-[#4F9CF9] px-9 py-3 rounded-lg text-sm font-medium">
                      Try Whitepace free  
                    </button>
                </div>
                <div className="bg-[#C4DEFD] h-[300px] md:h-[350px] rounded-sm">
                </div>
            </div>
        </section>
    )
}
export default Hero