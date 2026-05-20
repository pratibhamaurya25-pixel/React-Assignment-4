import data from "./components/data.js";

function App(){

  let isLoggedIn = true;
  let isAdmin = true;

  return(
    <>
    {isLoggedIn && isAdmin ? (
    <div>
    <h1 style={{textAlign:"center"}}>Welcome Admin</h1>
      {data.map((item) => (
        <div key={item.id} style={{border:"1px solid black",margin:"30px", padding:"20px"}}>
          <h2>{item.title}</h2>
          <p>{item.body}</p>
        </div>
      ))} 
      </div>
    ) : isLoggedIn ? (
        <h1>Welcome</h1>
      ) : (
        <h1>Please Login</h1>
      )
    }
    </>
  )
}

export default App;