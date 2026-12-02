import ListItem from "./ListItem";

interface LinksList {
  id: number;
  title: string;
  link: string;
  icon: string;
}

const links: LinksList[] = [
  {
    id: 1,
    title: "Weapons",
    link: "/weapons",
    icon: "/icons/weapon-icon.png",
  },
  {
    id: 2,
    title: "Mechs",
    link: "/mechs",
    icon: "/icons/mech-icon.png",
  },

  {
    id: 3,
    title: "Pilots",
    link: "/pilots",
    icon: "/icons/pilot-icon.png",
  },

  {
    id: 4,
    title: "Mods",
    link: "/mods",
    icon: "/icons/mod-icon.png",
  },

  {
    id: 5,
    title: "Implants",
    link: "/implants",
    icon: "/icons/implant-icon.png",
  },
];

const Header = () => {
  return (
    <header className="bg-bg-deep py-5">
      <div className="container">
        <div className="flex justify-between items-center">
          <div>
            <h2 className=" text-gray-200 font-chakra text-2xl font-bold flex items-center">
              <a href="/">
                Mech ST
                <img
                  src="/mech-silhouette.svg"
                  alt="Letter A image"
                  title="Letter A"
                  className="inline-block h-6 w-6"
                />
                TS
              </a>
            </h2>
          </div>

          <nav>
            <ul className="flex gap-5">
              {links.map((item) => (
                <ListItem
                  key={item.id}
                  {...item}
                  style="text-text-light font-display text-lg"
                  icon={item.icon}
                />
              ))}
            </ul>
          </nav>
          <div>
            <a
              href="/build-setup"
              className="clip-corner text-text-light font-display p-3 hover:bg-accent hover:shadow shadow-xl"
            >
              Build setup
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
