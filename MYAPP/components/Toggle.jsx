import React, { useState } from 'react'

export default function Toggle() {

    let [val, setVal] = useState('Hello');

    function changeVal(){
        if(val == 'Hello'){
            setVal('Hi');
        }
        else{
            setVal('Hello');
        }
    }
  return (
    <div>
        <h2>{val}</h2>
        <button onClick={changeVal}>Click to toggle</button>
    </div>
  )
} 
