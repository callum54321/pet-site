import { Link } from "react-router";

const Header = () => {
  const navMenu = [
    { link: "/dogs", name: "Dogs" },
    { link: "/cats", name: "Cats" },
    { link: "/about", name: "About Us" }, // Build this route
    { link: "/contact", name: "Contact" }, // Build this route
  ];

  return (
    <div className="relative min-h-16 w-full overflow-hidden border-b-1 p-4">
      {/* Background */}
      <div className="absolute inset-0 bg-[#00bb70]"></div>

      {/* Foreground */}
      <div className="relative z-10 grid grid-cols-6 items-center px-8 py-2">
        <h1 className="font-bold text-2xl col-span-2">FurFriends</h1>
        <ul className="nav-menu flex col-span-2 gap-20 items-center font-semibold text-md">
          {navMenu.map((navItem) => (
            <Link
              className="flex items-center justify-center hover:underline"
              to={navItem.link}
            >
              {navItem.name}
            </Link>
          ))}
        </ul>
        <div className="logo-container bg-black"></div>
      </div>
    </div>
  );
};

export default Header;
