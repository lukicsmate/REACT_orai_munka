import './App.css'
import Header from './Komponensek/Header.jsx'

function App() {

const osztaly = {
  "iskola" : "Logiker",
  "OsztályNev" : "8.A",
  "tanulok" : ["Édám","Éva","Boldizsár"]
 }

  return (
    <>
      <Header iskola={osztaly.iskola} />
      <main>
        <h2>{osztaly.OsztályNev} osztály</h2>
        <ul>
          {
            osztaly.tanulok.map((tanuloNev,index) =>{
              return<li key={index}>{tanuloNev}</li>
            })
          }
        </ul>
      </main>
      
    </>
  )
}

export default App
