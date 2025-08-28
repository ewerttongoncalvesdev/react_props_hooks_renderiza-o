import {useEffect, useState } from "react";

import Contador from "../contador/Contador";

function Tarefa() {
  const [completed, setCompleted] = useState(false);
  const [tarefa, setTarefa] = useState<string | JSX.Element>('');

   
  useEffect(() => {
    if(completed){
      setTarefa ( <Contador />);
    }else{
      setTarefa('');
    }
   
  },[completed])

  return (
    <>
      <h1>Componente Tarefa</h1>
      <h3>{tarefa}</h3>
      <button onClick={()=>setCompleted(!completed)}>{completed ? "Desfazer": "Concluir"}</button>
    </>
  )
}

export default Tarefa