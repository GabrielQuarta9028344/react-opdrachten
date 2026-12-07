import Header from "../../Components/Header";
import BookList from "../../Components/BookList";
import Layout from "../../Components/Layout";
const HomePage = () => {
    return (    <Layout>
      <Header />
      <section className="intro">
        <p className="eyebrow">Jouw volgende favoriete verhaal</p>
        <h1>Boeken die je bijblijven.</h1>
        <p className="intro-copy">
          Ontdek drie geliefde bestsellers en houd bij hoe vaak je ze hebt gelezen.
        </p>
      </section>
      <BookList />
    </Layout> );
}
 
export default HomePage;