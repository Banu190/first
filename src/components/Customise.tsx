function Customise() {
    return(
        <section className="bg-whte py24">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="flex justify-center">

                        <div className="bg-[#C4DEFD] w-full max-w-[460px] h-[240px] md:h-[300px] rounded-sm"></div>
 
                    </div>
                </div>
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#212529] leading-tight mb-6 max-w-xl">
                        Customise it to your needs
                    </h2>
                    <p className="text-[#212529] text-base leading-7 mb-8 max-w-xl">
                        Customise the app with plugins, custom themes and multiple text editors.
                        Or create your own scripts and plugins using the Extension API.
                    </p>
                    <button className="bg-[#4F9CF9] text-white px-6 py-3 rounded-lg text-sm font-medium">
                        lets go
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Customise