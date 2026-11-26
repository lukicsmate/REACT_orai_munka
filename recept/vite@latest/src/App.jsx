import './App.css'

function App() {
  const recipes =   
    {      
      id: 1,      
      name: "Gulyásleves",
      author: "Nagyapa",
      prepTime: 90,
      difficulty: "közepes",
      isVegetarian: false,
      ingredients: ["marhahús", "burgonya", "sárgarépa", "hagyma", "paprika"],    
    }
  return (
    <>
      <h2>{recipes.name}</h2>
      <p>elkészitesi ido: {recipes.prepTime}</p>
      <p>hozzávalok</p>
      <ul>
        {recipes.ingredients.map((hozzavalok,index)=>{
          return <li key={index}>{hozzavalok}</li>
        })}
      </ul>
    </>
  )
}

export default App
