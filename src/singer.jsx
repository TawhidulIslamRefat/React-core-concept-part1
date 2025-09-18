import "./App.css";
export default function Singers({singer}){
    return (
        <div className="student">
            <p>Name : {singer.name} </p>
            <p> Age : {singer.age}</p>
        </div>
    )
}