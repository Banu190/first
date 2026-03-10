function Pricing(){
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#212529] mb-6">
                        Choose Your Plan
                    </h2>
                    <p className="text-[#212529] text-base leading-7">
                        Whether you want to get organized, keep your personal life on track,
                        or boost workplace productivity, Evernote has the right plan for you.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 items-stretch">
                    
                    <div className="border border-[#FFE792] rounded-2-xl p-10 bg-white">
                        <h3 className="text-2xl font-sembiod text-[#212529] mb-6">
                            free
                        </h3>
                        <p className="text-4xl font-bold text-[#212529] mb-6">
                            $0
                        </p>
                        <p className="text-[#212529] mb-8 leading-7">
                            Capture ideas and find them quickly
                        </p>
                        <button className="border border-[#FFE492] px-6 py-3 rounded-lg text-sm font-medium text-[#212529]">
                            Get Started
                        </button>
                    </div>

                    <div className="rounded-2xl p-10 bg-[#043873] text-white scale-105">
                        <h3 className="text-2xl font-semibold mb-6">
                            Personal
                        </h3>
                        <p className="text-4xl font-bold text-[#FFE492] mb-6">
                            $11.99
                        </p>
                        <p className="mb-8 leading-7 text-blue-100">
                            Keep home and family on track
                        </p>
                        <button className="border border-[#4F9CF9] px-6 py-3 rounded-lg text-sm font-medium">
                            Get Started
                        </button>
                    </div>

                    <div className="border border-[#FFE792] rounded-2-xl p-10 bg-white">
                        <h3 className="text-2xl font-sembiod text-[#212529] mb-6">
                            Organization
                        </h3>
                        <p className="text-4xl font-bold text-[#212529] mb-6">
                            $49.99
                        </p>
                        <p className="text-[#212529] mb-8 leading-7">
                            Capture ideas and find them quickly
                        </p>
                        <button className="border border-[#FFE492] px-6 py-3 rounded-lg text-sm font-medium text-[#212529]">
                            Get Started
                        </button>
                    </div>

                </div>
            </div>
        </section>

    )
}

export default Pricing