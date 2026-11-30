import ListItem from "./ListItem";

interface LinksList {
  id: number;
  title: string;
  link: string;
}

const links: LinksList[] = [
  {
    id: 1,
    title: "Weapons",
    link: "/weapons",
  },
  {
    id: 2,
    title: "Mechs",
    link: "/mechs",
  },

  {
    id: 3,
    title: "Pilots",
    link: "/pilots",
  },

  {
    id: 4,
    title: "Mods",
    link: "/mods",
  },

  {
    id: 5,
    title: "Implants",
    link: "/implants",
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
