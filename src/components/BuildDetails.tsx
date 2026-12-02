
type BuildDetailsProps = {
  topicName?: string;
  topicImage: string;
  detailName: string;
};

const BuildDetails = ({ topicName, topicImage, detailName }: BuildDetailsProps) => {
  return (
    <div className="flex items-center justify-between ">
      <p className="text-lg">{detailName}</p>
      <a href="#" className="flex  items-center gap-2">
        <p className="text-text-light">{topicName}</p>
        <img className="w-10" src={topicImage} alt={topicName} />
      </a>
    </div>
  );
};

export default BuildDetails;
