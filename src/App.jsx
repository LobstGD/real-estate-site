import './App.css'
import './header/Header.jsx'
import Feed from './feed/Feed'
import Second from './second-page/Second'
import Header from './header/Header.jsx'
import ThirdPage from './third-page/ThirdPage.jsx'
import FourthPage from './fourth/FourthPage.jsx'

function App() {
  return (
    <>
       <main className="container">
        <section className="snap-page">
          <Header />
          <Feed />
        </section>
        <section className="snap-page">
          <Second />
        </section>
        <section className='snap-page'>
          <ThirdPage />
        </section>
        <section className='snap-page'>
          <FourthPage />
        </section>
      </main>
    </>
  )
}

export default App
