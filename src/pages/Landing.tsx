import Header from "../components/Header";
import PublishedBuild from "../components/PublishedBuild";
const Landing = () => {
  return (
    <div>
      <Header />

      <section>
        <div className="container">
          <div>
            <div>
              <h1 className="text-4xl font-bold mb-4">Welcome to Mech ST</h1>
            </div>

            <div>
              <PublishedBuild />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
