// function UnOrderlist(){
//   return(
//     <ul>
//       <li>mango</li>
//       <li>orange</li>
//       <li>grapes</li>
//       <li>banana</li>
//       <li>pineapple</li>
//     </ul>
//   )
// }
// export default UnOrderlist
// import Greeting from "./components/Greeting/"
//  let arr=["mouni","deepu","srinu","dhana"]
// function App(){
//   return(
//     <div>
//     <Greeting name={arr[0]}/>
//     <Greeting name={arr[1]}/>
//     <Greeting name={arr[2]}/>
//     <Greeting name={arr[3]}/>
//     </div>
//   )
// }
// export default App


// let data=""
// await fetch('https://fakestoreapi.com/products')
//   .then(res => res.json())
//   .then(json => {data=json});

import axios from 'axios'
let response=await axios.get('https://fakestoreapi.com/products')
console.log(response)
  function App(){
    return(
      <>
      {response.data.map(e=>
        <>
        <img src={e.image}/>
        <h1>{e.title}</h1>
        <p>{e.description}</p>
        <p>{e.price}</p>
        <p>{e.category}</p>
        </>

      )}
      
      </>
    )
  }
  export default App
