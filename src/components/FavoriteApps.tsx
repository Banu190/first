function FavoriteApps() {
  return (
    <section className="bg-[#043873] text-white py-24">
      {/* тёмно-синяя секция */}

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* 2 колонки */}

        <div className="flex justify-center">
          {/* левая колонка = круглая заглушка */}

          <div className="w-full max-w-[420px] h-[320px] md:h-[360px] rounded-full border-2 border-[#C4DEFD]">
          </div>
        </div>

        <div>
          {/* правая колонка = текст */}

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-xl">
            Work with Your Favorite Apps Using whitepace
          </h2>

          <p className="text-blue-100 text-base leading-7 mb-8 max-w-xl">
            Whitepace teams up with your favorite software. Integrate with over
            1000+ apps with Zapier to have all the tools you need for your project
            success.
          </p>

          <button className="bg-[#4F9CF9] px-6 py-3 rounded-lg text-sm font-medium">
            Read more
          </button>
        </div>
      </div>
    </section>
  )
}

export default FavoriteApps