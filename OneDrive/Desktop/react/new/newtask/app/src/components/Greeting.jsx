import Profile from "./Profile.jsx"
  
function Greeting(props){
    return(
        <div>
           <Profile name={props.name}/>
        <p>25th december is declared holiday.. </p>
        </div>
    )
}
export default Greeting