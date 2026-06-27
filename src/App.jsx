import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // STATE HOOKS
 const[currentPrice, setCurrentPrice] = useState(100);
 const [alertPrice, setAlertPrice] = useState(105);
 const [isAlertTriggered, setIsAlertTriggered] = useState(false);
// USEEFFECT HOOK
 useEffect(() =>{
  if(currentPrice >= alertPrice){
    setIsAlertTriggered(true);
  } else {
    setIsAlertTriggered(false);
  }
 }, [currentPrice, alertPrice]);

  return (
    <>
    {/* Price Display */}
    <div className='Price-Display'>
    <p>Current Price: {currentPrice}</p>
    <p>Alert Price: {alertPrice}</p>
    <p>Alert Triggered: {isAlertTriggered.toString()}</p>
    </div>
    {/* Price Controls */}
    <div className='Price-Controls'>
      <button onClick={() => setCurrentPrice(prevCurrentPrice => prevCurrentPrice + 1)}>Increase Price</button>
      <input type="number" value={alertPrice} onChange={(e) => setAlertPrice(Number(e.target.value))} />
    </div>
    {/* Alert Message */}
    <div className='Alert-Message'>
      {isAlertTriggered && <b>🚨 ALERT...TARGET PRICE REACHED</b>}

    </div>

    
    </>

  )
}

export default App
