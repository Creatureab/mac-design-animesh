"use client";
const Hero = () => {
  return (
    <section className="relative w-full h-fit lg:h-[80vh] flex flex-col items-center mt-40 lg:mt-20 2xl:mt-[7vh] justify-center">
      <div className="container mx-auto w-full lg:w-2/3 text-center flex flex-col items-center px-5">
        <h1 className="relative font-semibold lg:text-3xl 2xl:text-5xl text-white justify-center gap-5 mt-20 py-2">
          MacBook Pro
        </h1>
        <img
          src="/title.png"
          alt="MacBook Title"
          className="w-full max-w-full h-auto mb-8"
        />

        <video
          src="/videos/hero.mp4"
          autoPlay
          muted
          playsInline
          className="w-full max-w-4xl mx-auto lg:translate-y-5 2xl:translate-y-0"
        />

        <div className="flex flex-col items-center mt-10 lg:mt-5">
          <button className="relative z-10 bg-blue-600 text-white py-2 px-6 mb-5 rounded-full font-semibold text-lg cursor-pointer hover:bg-white hover:text-black transition-all duration-300 ease-in-out">
            Buy
          </button>
          <p className="text-white text-center font-semibold lg:text-lg">
            From $1599 or $133/mo for 12 months
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;