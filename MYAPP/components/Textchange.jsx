import React from 'react'
import {useState} from 'react'

export default function Textchange() {
  let [text,setText] = useState('Hello')

  function changeText(){
    setText('Hi')
  }
  return (
    <div>
      <h2>{text}</h2>
      <button onClick={changeText}>Change Text</button>
    </div>
  )
}
