
const PublishedBuild = () => {
  return (
    <>
      <div className="shadow-[0_1px_50px] shadow-bg-deep/10 relative border-text-dark rounded-xl flex-col gap-4 w-90 flex justify-center">
      <div className="flex justify-between items-center w-full">
        <div className="clip-slant-r w-1/2 bg-text-dark py-2 rounded-tl-lg flex justify-center items-center">
          <h2 className="text-center font-bold text-text-light">Mech name</h2>
        </div>

        <div className="clip-slant-l-rev font-arame w-1/2 text-lg bg-bg-natural py-2 px-10 rounded-tr-xl flex gap-2 items-center">
          <p className="font-display text-text-muted">Lvl:</p> <p className="font-black ml-1 text-2xl">01</p>
        </div>
      </div>
        

        <div className="flex flex-col gap-4 w-full p-4">
          <div className="flex justify-center items-center">
            <img
              src="/mech-build-image/Eclipse.png"
              alt="Mech image"
              className=""
            />
          </div>

          <div className="clip-top-cut absolute bottom-0 left-0 right-0 p-4 bg-text-dark rounded-b-lg text-text-light">
            <div>
              <h3 className="mb-2">Build Name</h3>
            </div>
            <div className="font-display tracking-wide flex flex-col gap-2">
              <div className="flex items-center justify-between ">
                <p className="text-lg">Weapon</p>
                <a href="#" className="flex  items-center gap-2">
                  <p className="text-text-light">Gemini 10</p>
                  <img className="w-10" src="/Gemini10-hex-image.png" alt="Gemini 10" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PublishedBuild;
