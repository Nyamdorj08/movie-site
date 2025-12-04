import Header from "./_features/_components/Header";
import HeroSection from "./_features/_components/HeroSection";
import Footer from "./_features/_components/footer";
import More from "./_features/_components/more";

const Homepage = () => {
  return (
    <>
      <main>
        <Header />
      </main>
      <div>
        <HeroSection />
      </div>
      <div className="ml-12">
        <More />
      </div>
      <div className="pt-8">
        <Footer />
      </div>
    </>
  );
};

export default Homepage;
