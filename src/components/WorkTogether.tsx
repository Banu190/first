function WorkTogether(){
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <div className="order-1 md:order-1">
                    <div className="w-full h-[320px] md:h-[380px] rounded-full border-2 border-[#C4DEFD]">

                    </div>
                </div>
                <div className="order-2 md:order-2">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#212529] leading-tight mb-6 max-w-xl">
                       Work together 
                    </h2>
                    <p className="text-[#212529] text-base lesding-7 mb-8 max-w-2xl">
                        With whitepace, share your notes with your colleagues and collaborate on them. You can also publish a note to the internet and share the URL with others.
                    </p>
                    <button className="bg-[#4F9CF9] text-white px-6 py-3 rounded-lg text-sm font-medium">
                        Try it now
                    </button>
                </div>
            </div>
        </section>
    )
}
export default WorkTogether