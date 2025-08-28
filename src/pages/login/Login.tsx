import { useState } from "react";
import Tarefa from "../tarefa/Tarefa";

function Login() {
  const [isLogged, setIsLogged] = useState(false);

  return (
    <>
    {
      isLogged ? (
      <Tarefa /> 
      ) : (
      <div>
        <h1>Login</h1>
      <button onClick={()=> setIsLogged(true)}>Entrar</button>
      </div>
      )}
    </>
  )
}

export default Login