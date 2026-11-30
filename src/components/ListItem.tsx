type ListProps = {
    title: string;
    link: string;
    style?: string;
}

const ListItem = ({title, link, style}:ListProps) => {
  return (
    <li className={` ${style}`}>
       <a href={link} className="clip-corner py-3 px-5 hover:bg-hover-bg hover:shadow shadow-xl">{title}</a> 
    </li>
  )
}

export default ListItem