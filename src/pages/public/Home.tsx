import AboutUs from "../../components/home/AboutUsSestion";
import DiscoverMore from "../../components/home/DiscoverMoreSection";
import HeroSection from "../../components/home/HeroSection";
import PageContainer from "../../components/layout/Container";
import Footer from "../../components/layout/Footer";
import Navbar from "../../components/layout/Navbar";

const Home = () => {
  return (
    <PageContainer title="HR Mangement">
      <Navbar />
      <HeroSection />
      <AboutUs />
      <DiscoverMore />
      <Footer />
    </PageContainer>
  );
};

export default Home;
