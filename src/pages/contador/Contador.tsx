import { useState } from "react"

function Contador() {
  const [valor, setValor] = useState(0)

  function handleClick(){
    setValor(valor + 1)
  }

  function handleClick1(){
    setValor (valor - 1)
  }

  return (
    <>
    <div>Componente Contador</div>
    <p>O valor inicial é: {valor}</p>
    <button onClick={handleClick}>Adicionar 1</button>
    <button onClick={handleClick1}> Retira 1</button>
    </>
  )
}

export default Contador