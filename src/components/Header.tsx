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
    link: "#",
  },
  {
    id: 2,
    title: "Mechs",
    link: "#",
  },

  {
    id: 3,
    title: "Pilots",
    link: "#",
  },

  {
    id: 4,
    title: "Mods",
    link: "#",
  },

  {
    id: 5,
    title: "Implants",
    link: "#",
  },
];

const Header = () => {
  return (
    <header className="bg-gray-900 py-5">
      <div className="container">
        <div className="flex justify-between items-center">
          <div>
            <h2 className=" text-gray-200 font-chakra text-2xl font-medium">
              Mech STATS
            </h2>
          </div>

          <nav>
            <ul className="flex gap-5">
              {links.map((item) => (
                <ListItem key={item.id} {...item} style="text-gray-200 font-chakra text-lg" />
              ))}
            </ul>
          </nav>
          <div>
            <button className="text-gray-200">Build setup</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
