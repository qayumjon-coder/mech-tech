type ListProps = {
  title: string;
  link: string;
  style?: string;
};

const ListItem = ({
  title,
  link,
  style,
  icon,
}: ListProps & { icon: string }) => {
  return (
    <li className={` ${style}`}>
      <a
        href={link}
        className="clip-corner [--c:8px] [--d:2px] py-3 px-5 flex items-center gap-1 hover:bg-hover-bg hover:shadow shadow-xl"
      >
        <img src={icon} alt={title} className="h-7 w-1/2" />

        {title}
      </a>
    </li>
  );
};

export default ListItem;
