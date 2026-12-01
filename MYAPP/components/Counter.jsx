import React from 'react'

export default function Counter() {
    let [count, setCount] = useState(0)

    function incr(){
        setCount(count+1)
    }
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={incr}>Increment</button>
      <button onClick={() => setCount(count-1)}>Decrement</button>
    </div>
  )
}