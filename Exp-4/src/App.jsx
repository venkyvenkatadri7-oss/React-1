import React, { useState } from 'react'; 
import './App.css'; // Optional if you want to add external styles 
 
function App() { 
  const [count, setCount] = useState(0); 
 
  const increment = () => setCount(prev => prev + 1); 
  const decrement = () => setCount(prev => prev - 1); 
  const reset = () => setCount(0); 
 
  const containerStyle = { 
    textAlign: 'center', 
    marginTop: '100px', 
    fontFamily: 'Arial, sans-serif', 
  }; 
 
  const buttonStyle = { 
    margin: '10px', 
    padding: '10px 20px', 
    fontSize: '16px', 
    cursor: 'pointer', 
  }; 
 
  const countStyle = { 
    fontSize: '32px', 
    margin: '20px 0', 
  }; 
 
  return ( 
    <div style={containerStyle}> 
      <h1>React Counter App</h1> 
      <div style={countStyle}>Count: {count}</div> 
      <button style={buttonStyle} onClick={increment}>Increment</button> 
      <button style={buttonStyle} onClick={decrement} disabled={count === 
0}>Decrement</button> 
      <button style={buttonStyle} onClick={reset}>Reset</button> 
    </div> 
  ); 
} 
 
export default App;