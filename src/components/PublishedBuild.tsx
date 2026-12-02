import BuildDetails from "./BuildDetails";

const PublishedBuild = () => {
  return (
    <>
      <div className="shadow-[0_1px_20px_rgba(0,0,0,0.1)] relative border-border rounded-xl flex-col gap-4 w-100 flex justify-center items-center">
        <div className="flex flex-col gap-4 w-full p-4">
          <div className="clip-bottom-cut w-full bg-bg-deep py-2 rounded-t-lg">
            <h2 className="text-center font-bold text-text-light">Mech name</h2>
          </div>
          <div className="flex justify-center items-center">
            <img
              src="/mech-build-image/Eclipse.png"
              alt="Mech image"
              className=""
            />
          </div>
          <div className="drop-shadow-[0_4px_6px_rgba(23,32,34,0.35)]">
            <div className="clip-top-cut absolute bottom-0 left-0 right-0 p-4 bg-bg-deep rounded-b-md text-text-light">
              <div>
                <h3 className="mb-2">Build Name</h3>
              </div>
              <div className="font-display tracking-wide">
                <BuildDetails
                  topicName="Gemini 10"
                  topicImage="/Gemini10-hex-image.png"
                  detailName="Weapon"
                />
                <BuildDetails
                  topicName="Pilot"
                  topicImage="/pilots/pilot-reference.png"
                  detailName="Pilot"
                />
                <BuildDetails
                  topicName="Gemini 10"
                  topicImage="/Gemini10-hex-image.png"
                  detailName="Publisher"
                />
                <BuildDetails
                  topicName="Gemini 10"
                  topicImage="/Gemini10-hex-image.png"
                  detailName="Mods"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PublishedBuild;
