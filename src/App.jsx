import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

// import ErrorMessage from "./Components/ErrorMessage";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import ErrorMessage from "./Components/ErrorMessage";
import FoodItems from "./Components/FoodItems";
import Form from "./Components/form"


function App() {
  const [docter, setdocter] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    featch()
  }, [])

  const filteredData = docter.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())

  )

  const featch = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await response.json()
    console.log(data)
    setdocter(data)

  }



  return (
    <>
      <Form />
      {/* {docter.map((item) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <p>{item.username}</p>

        </div> */}

      {/* ))} */}
      {/* <div>
        <input type="text" placeholder="search... " value={search} onChange={(e) => setSearch(e.target.value)} />
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <p key={item.id}>{item.username}</p>
          ))
        ) : (
          <p>No results found</p>
        )}
      </div> */}

    </>
  );
}

export default App;
