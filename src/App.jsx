import Actor from "./Actors";
import "./App.css";
import Singers from "./singer";


function App() {
  const actors = ['Bappa raj','Omor sany','Suleman sah','Anwer'];
  const singers = [
    {id: 1, name:'Tahsan', age: 45},
    {id: 2, name:'Ami', age: 25},
    {id: 3, name:'Hogad vai', age: 33}
  ]
  return (
    <>
      <h1>React Core Concep</h1>
      {
        singers.map(singer => <Singers key={singer.id} singer={singer}></Singers>)
      }
       {/* {
        actors.map(actor => <Actor actor={actor}></Actor>)
       } */}
       {/* <ToDo task="Learn React" isDone={true} time={time}></ToDo>
       <ToDo task="Recap boom" isDone={false}></ToDo>
       <ToDo task="Learn BAlchal" isDone={true}></ToDo> */}
       {/* <Student></Student>
       <Student></Student>
       <Person></Person>
       <Developer name="mozumder" tech="JS"></Developer>
       <Developer name="tozumder" tech="PY"></Developer>
       <Developer name="sabana" tech="C"></Developer>
       <Players name="Mbappe" goals="40"></Players>
       <Players name="Rodrygo" goals="60"></Players>
       <Players name="Vinicius" ></Players> */}
    </>
  );
}

function Person(){
  const age = 20;
  const name = 'Refat';
  const persontStyle = {
    color:'red',
    padding:'10px',
    marginTop:'50px'
  }
  return(
    <p style={persontStyle}>Amar sonar bangla ami tomay valobashi: {name} {age}</p>
  )
}

function Developer(props){
  console.log(props);
  return(
    <div style={{
      border:'2px solid green',
      borderRadius:'15px',
      marginTop:'50px'
    }}>
      <h2>Developer : {props.name}</h2>
      <h3>Technology : {props.tech}</h3>
    </div>
  )
}
function Players ({name,goals = 20}){
  return(
    <div className="student">
      <h2>Name :{name} </h2>
      <h3>Goals : {goals} </h3>
    </div>
  )
}


function Student(){
  return(
    <div className="student">
      <p className="p">Name :</p>
      <p className="p">Depertment :</p>
    </div>
  )
}

function Sports (){
  return(
    <div>
      <h3>Football</h3>
      <p>Playing and win </p>
    </div>
  )
}

export default App;
