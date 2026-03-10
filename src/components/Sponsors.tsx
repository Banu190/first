import apple from "../assets/logos/apple.jpg"
import microsoft from "../assets/logos/microsoft.png"
import slack from "../assets/logos/slack.jpg"
import google from "../assets/logos/google.png"

function Sponsors() {
  return (
    <section className="bg-white py-24">
      {/* секция с белым фоном */}

      <div className="max-w-7xl mx-auto px-6">
        {/* контейнер */}

        <h2 className="text-4xl md:text-5xl font-bold text-center text-[#212529] mb-16">
          Our sponsors
        </h2>
        {/* заголовок */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center">

            <img src={apple} alt="Apple" className="h-8 object-contain" />

            <img src={microsoft} alt="Microsoft" className="h-8 object-contain" />

            <img src={slack} alt="Slack" className="h-8 object-contain" />

            <img src={google} alt="Google" className="h-8 object-contain" />

        </div>
      </div>
    </section>
  )
}

export default Sponsors