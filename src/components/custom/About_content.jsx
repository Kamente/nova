/* eslint-disable react/prop-types */

function AboutContent({selected}) {
  return (
    <div className="text-gray-500 text-base lg:text-[17px] w-full">
        {
            selected == 1 ?
            <div className="space-y-3">
            <p>Welcome to Nova Industries, where a passion for agriculture meets a commitment to sustainable growth. Established with a vision to redefine the landscape of farming, we take pride in being a leading force in the agricultural industry. Our journey is rooted in a deep understanding of the land, a respect for nature, and an unwavering dedication to fostering a thriving agricultural ecosystem.</p>
        </div>
        : selected == 2 ?
        <div className="space-y-3">
            <p>Guided by a deep respect for the land and a dedication to ethical farming, we aim to be a beacon of excellence in the agricultural industry. Our mission extends beyond mere productivity; we aspire to create a global impact by fostering a harmonious relationship between agriculture and the environment.</p>
        </div>
        : selected == 3 ?
        <div className="space-y-3">
            <p>At Nova, our vision is to be a global leader in revolutionizing agriculture, driving positive change through innovation, sustainability, and a steadfast commitment to excellence. We envision a future where our integrated solutions empower farmers worldwide, fostering resilient ecosystems, and ensuring food security for generations to come.</p>
        </div>
        : selected == 4 ?
        <div className="space-y-3">
            <p><b>Our mission </b>is to provide effective agricultural solutions.</p>
            <p><b>Our vision </b>is to improve the living standards of the African farmer by creating shared value through distribution of innovative, eco-friendly & top-of-the-range agro-inputs that maximize yield and provide a return on investment.</p>
            <p><b>Our brand promise </b>is to grow with our clients and stakeholders – we commit to delivering innovative, affordable, cutting-edge and eco-friendly agro-input solutions in a timely and consistent manner, at the convenience of our clients.</p>
            <p><b>Our corporate values </b>are innovation and excellence.</p>
        </div> 
        :
        <p className="text-center">Lachlan Toll Free</p>
        }
    </div>
  )
}

export default AboutContent