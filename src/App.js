import { Header, Intro, ProjectIndex, About, Contact, Footer } from './components/Sections';
import './styles/portfolio.css';

const App = () => (
  <>
    <Header />
    <main>
      <Intro />
      <ProjectIndex />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
