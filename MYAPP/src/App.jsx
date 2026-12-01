import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import  stud from '../components/students.json'
import Cards from './Cards'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import greet from "./components/Navbar"

function App() {
  // const [count, setCount] = useState(0)
  let data = [
    {name: 'Alok', city: 'Noida', email: 'alok123@gmail.com'},
    {name: 'suresh', city: 'Delhi', email: 'suresh321@gmail.com'},
  ]

  let [myData, setMydata] = useState(data);

  function showData(){
    myData = data;
    setMydata(myData);
  }

  function clearData(){
    myData = [];
    setMydata(myData);
  }

  function showGraph(){
    var h1 = parseInt(document.getElementById('p1').value); // p1 is id of textfield
    var h2 = parseInt(document.getElementById('p2').value); // p2 is id of textfield
    var h3 = parseInt(document.getElementById('p3').value); // p3 is id of textfield

  let graph = `Person1 : <input disabled type='text' style='background-color: cyan;
  border: 2px solid green; width: ${h1+150}px;'><br></br>\
               Person2 : <input disabled type='text' style='background-color: cyan;
  border: 2px solid green; width: ${h2+150}px;'><br></br>\
               Person3 : <input disabled type='text' style='background-color: cyan;
  border: 2px solid green; width: ${h3+150}px;'><br></br>`;

  document.getElementById('bar').innerHTML = graph;
  
  }
  return (
    <>

{/* ******************************************************************************************** */}

      <div>
        <h2>Data coming from an array:</h2>
        {
          data.map((element) =>
          <h3>Name: {element.name}, City: {element.city}, Email: {element.email}</h3>)
        }
      </div>

      <div>
        <h2>Data coming from an Array </h2>
        <table border={1} width='45%'>
          <tr>
            <th>Name</th>
            <th>City</th>
            <th>Email</th>
          </tr>
          {data.map((element)=>
          <tr>
            <td>{element.name}</td>
            <td>{element.city}</td>
            <td>{element.email}</td>
          </tr>)}
        </table>
      </div>

{/* ******************************************************************************************** */}
      <div>
        <h3 className='comp1h3'>Student Information</h3>
        <table border='2' width='50%' height='200px' align='center'>
          <tr>
            <th>ID</th><th>Name</th><th>Gender</th><th>Class</th><th>Email</th>
          </tr>
          {
            stud.map((element) =>
            <tr>
              <td>{element.ID}</td>
              <td>{element.Name}</td>
              <td>{element.Gender}</td>
              <td>{element.Class}</td>
              <td>{element.Email}</td>
            </tr>)
          }
        </table> <br></br>
      </div>

{/* ******************************************************************************************** */}

     <div>

      <label>Person-1 : </label>
      <input type='text' id='p1'></input> <br></br>
      <label>Person-2 : </label>
      <input type='text' id='p2'></input> <br></br>
      <label>Person-3 : </label>
      <input type='text' id='p3'></input> <br></br>

      <button type='submit' id='graph' onClick={showGraph}> Show Graph</button>

      <div id='bar' ></div>

     </div>

{/* ******************************************************************************************** */}

    <div>
      <Cards name="Alok" role="Engineer" dept="Accounts"/>
      <Cards name="Ram" role="Manager" dept="Sales"/>
    </div>

{/* ******************************************************************************************** */}

    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/greet" element={<Greet-user/>}></Route>
    </Routes>
    </BrowserRouter>

{/* ******************************************************************************************** */}

    <div>
      <h2>Data coming from an array:</h2>
      {
        myData.map((element) =>
        <h3>Name: {element.name}, City: {element.city}, Email: {element.email}</h3>)
      }
      <button onClick={showData}>Show Data</button><button onClick={clearData}>Clear Data</button>
    </div>

    </>
  )
}

export default App
