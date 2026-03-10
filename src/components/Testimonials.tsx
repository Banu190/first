function Testimonials() {
  return (
    <section className="bg-white py-24">
      {/* секция отзывов */}

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl md:text-5xl font-bold text-center text-[#212529] mb-16">
          What Our Clients Says
        </h2>
        {/* заголовок */}

        <div className="grid md:grid-cols-3 gap-8">
          {/* сетка из 3 карточек */}

          <div className="bg-white p-8 rounded-xl shadow-lg">
            {/* карточка */}

            <p className="text-[#212529] leading-7 mb-6">
              Whitepace is designed as a collaboration tool for businesses that
              is a full project management solution.
            </p>

            <div className="flex items-center gap-4">
              {/* блок автора */}

              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>

              <div>
                <p className="font-semibold text-[#212529]">
                  Oberon Shaw
                </p>
                <p className="text-sm text-gray-500">
                  MCH
                </p>
              </div>

            </div>
          </div>


          <div className="bg-[#4F9CF9] text-white p-8 rounded-xl shadow-lg">
            {/* выделенная карточка */}

            <p className="leading-7 mb-6">
              Whitepace is designed as a collaboration tool for businesses that
              is a full project management solution.
            </p>

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 bg-blue-200 rounded-full"></div>

              <div>
                <p className="font-semibold">
                  Oberon Shaw
                </p>
                <p className="text-sm text-blue-100">
                  MCH
                </p>
              </div>

            </div>
          </div>


          <div className="bg-[#4F9CF9] text-white p-8 rounded-xl shadow-lg">

            <p className="leading-7 mb-6">
              Whitepace is designed as a collaboration tool for businesses that
              is a full project management solution.
            </p>

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 bg-blue-200 rounded-full"></div>

              <div>
                <p className="font-semibold">
                  Oberon Shaw
                </p>
                <p className="text-sm text-blue-100">
                  MCH
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Testimonials