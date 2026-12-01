import React, { useState } from 'react'

export default function Arrays() {

    var obj = [
        {id: 0, name: 'Alok', city: 'Noida', email: 'alok123@gamil.com'},
        {id: 1, name: 'Suresh', city: 'Delhi', email: 'suresh123@gamil.com'},
        {id: 2, name: 'Swati', city: 'Lucknow', email: 'swati123@gamil.com'},
    ];
    
    var[data, setData] = useState(obj);

  return (
    <div>
        {
            data.map((element) =>{
                return(
                <h3 key={element.id}>Name: {element.name}, City: {element.city}, Email: {element.email}
                <button onClick={() => removeElement(element.id)}>Delete</button></h3>
                );
            })
        }  
    </div>
  )
}
