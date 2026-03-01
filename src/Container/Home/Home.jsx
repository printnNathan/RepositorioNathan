import Navbar from '../../components/Navbar/Navbar';
import Article from '../../components/Article/Article';
import Sobre from '../../components/Sobre/Sobre';
import Habilidades from '../../components/Habilidades/Habilidades';
import Competencias from '../../components/Competencias/Competencias';
import CTASection from '../../components/CTASection/CTASection';
import Localizacao from '../../components/Localizacao/Localizacao';
import Footer from '../../components/Footer/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat/WhatsAppFloat';

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Article />
        <Sobre />
        <Habilidades />
        <Competencias />
        <CTASection />
        <Localizacao />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default Home;
