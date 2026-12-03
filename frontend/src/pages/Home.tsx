import HomeBackground from "../assets/HomeBackground.svg?react";

const Home = () => {
  return (
    <div className="relative h-full w-full overflow-hidden border-b-3 flex flex-col">
      {/* Background SVG */}
      <HomeBackground
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      />

      {/* Foreground */}
      <div className="relative z-10 flex-1 grid grid-cols-2">
        {/* Left */}
        <div className="flex items-center justify-center">
          <h1>Homepage</h1>
        </div>
      </div>
    </div>
  );
};

export default Home;
