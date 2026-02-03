import BannerImage from'../../assets/images/kitchen.jpg'

const Banner = () => {
  return (
  
      <div>
<div className="hero min-h-screen " style={{backgroundImage: `url(${BannerImage})`,
borderRadius:'20px'}}>
<div className="hero-overlay bg-opacity-60 bg-black rounded-[20px]"></div>
  <div className="hero-content text-center text-neutral-content">
    <div className="max-w-3xl text-white">
      <h1 className="mb-5 text-5xl font-bold font-serif">Discover an exceptional cooking class tailored for you!</h1>
      <p className="mb-5">Having a variety of restaurant options near you can be incredibly convenient. Whether it’s a quick bite during your lunch break or a special occasion dinner with friends and family, having multiple choices allows you to tailor your dining experience to suit your needs.</p>
      <div className="flex flex-col md:flex-row gap-10 justify-center"><button className="btn bg-blue-700 font-bold text-white rounded-full">Explore Now</button>
      <button className="btn btn-outline text-white font-bold rounded-full">Our Feedback</button></div>
    </div>
  </div>
</div>
      </div>

  
  );
};

export default Banner;