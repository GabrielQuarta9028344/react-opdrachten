import './App.css'
import BookList from '../Components/BookList.jsx'
import Header from '../Components/Header.jsx'
import Layout from '../Components/Layout.jsx'

function App() {
  return (
    <Layout>
      <Header />
      <section className="intro">
        <p className="eyebrow">Jouw volgende favoriete verhaal</p>
        <h1>Boeken die je bijblijven.</h1>
        <p className="intro-copy">
          Ontdek drie geliefde bestsellers en houd bij hoe vaak je ze hebt gelezen.
        </p>
      </section>
      <BookList />
    </Layout>
  )
}

export default App
