type ListProps = {
    title: string;
    link: string;
    style?: string;
}

const ListItem = ({title, link, style}:ListProps) => {
  return (
    <li className={style}>
       <a href={link} className="py-3 px-5 hover:bg-gray-800 hover:shadow shadow-xl">{title}</a> 
    </li>
  )
}

export default ListItem