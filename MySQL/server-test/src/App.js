import logo from './logo.svg';
import './App.css';
import axios from "axios";

function App() {

  const apiCall=()=>{
    axios.get("http://localhost:8080").then((data)=>{
      console.log(data);
    })
  }

  return (
    <div className="App">
     <button onClick={apiCall}>Make api call</button>
    </div>
  );
}

export default App;
