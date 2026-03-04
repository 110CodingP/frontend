import React, { useState, useEffect } from 'react'

const Home = props => {
    useEffect(() => {
    fetch("http://localhost:3000/api/hello", {
      headers: {
        "User-Agent": "the-odin-project"
      }
    })
    .then((response) => setState(response.json()))
    .catch((error) => console.error(error));
  }, [])

    const [state, setState] = useState('')

  return(
    <div>
      Home
      <p>{state}</p>
    </div>
 )
};

export default Home;
