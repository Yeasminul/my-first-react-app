import Counter from './counter';
import Batsman from './Batsman';
import './App.css'

function App() {
  
  function handleClick(){
    alert("I am clicked.")
  }

  function myClass(){
    alert("This is react project")
  }

  const myFunction = () =>{
    alert("clicked button2")
  }

  return (
    <>
     
      <h3>Vite + React</h3>
             <Batsman></Batsman>
           <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button onClick={myClass}>Button</button>
      <button onClick={myFunction}>Button2</button>
      
    </>
  )
}

export default App
