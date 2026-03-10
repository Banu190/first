function Footer() {
  return (
    <footer className="bg-[#043873] text-white pt-20 pb-8">
      {/* footer = нижняя часть сайта */}

      <div className="max-w-7xl mx-auto px-6">
        {/* общий контейнер */}

        <div className="grid md:grid-cols-5 gap-10 pb-12 border-b border-blue-800">
          {/* верхняя часть footer
              grid = колонки
              border-b = линия снизу */}

          <div className="md:col-span-2">
            {/* колонка с логотипом и описанием */}

            <h3 className="text-2xl font-bold mb-4">
              whitepace
            </h3>

            <p className="text-blue-100 leading-7 max-w-sm">
              Whitepace was created for the new ways we live and work. We make a
              better workspace around the world.
            </p>
          </div>

          <div>
            {/* колонка Product */}

            <h4 className="font-semibold mb-4">Product</h4>

            <ul className="space-y-3 text-blue-100 text-sm">
              <li><a href="#">Overview</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Customer stories</a></li>
            </ul>
          </div>

          <div>
            {/* колонка Resources */}

            <h4 className="font-semibold mb-4">Resources</h4>

            <ul className="space-y-3 text-blue-100 text-sm">
              <li><a href="#">Blog</a></li>
              <li><a href="#">Guides</a></li>
              <li><a href="#">Help center</a></li>
            </ul>
          </div>

          <div>
            {/* колонка Company */}

            <h4 className="font-semibold mb-4">Company</h4>

            <ul className="space-y-3 text-blue-100 text-sm">
              <li><a href="#">About us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Media kit</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-blue-100">
          {/* нижняя строка footer */}

          <p>©2021 Whitepace LLC.</p>

          <div className="flex gap-6">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer