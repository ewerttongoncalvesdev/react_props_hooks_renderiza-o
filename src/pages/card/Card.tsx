interface cardProps{
    titulo: string;
    texto: string;
    img: string;
}

function Card(props: cardProps) {
  return (
    <>
    <h1>Card</h1>
    <h2>{props.titulo}</h2>
    <img src={props.img} alt="" />
    </>
  )
}

export default Card
