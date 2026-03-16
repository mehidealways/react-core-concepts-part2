import { useState } from "react"

export default function Batsman() {
  const [run, setRuns] = useState(0)
  const [sixes ,setSixes] = useState(0)
  
  const handleSingles = () => {
    const updatedRuns = run + 1
    setRuns(updatedRuns)
  }
  const handleFourRuns = () => {
    const updatedFourRuns = run + 4
    setRuns(updatedFourRuns)
  }
  const handleSixRuns = () => {
    const updatedSixRuns = run + 6;
    const updateSixes = sixes + 1
    setSixes(updateSixes)
    setRuns(updatedSixRuns);
  }



  //? Style
    const BatsManStyle = {
    marginBottom: '40px',
    border: '2px solid tomato',
    padding: '30px',
  };
  return (
    <div style={BatsManStyle}>
      <h3>Player : Bangla Batsman</h3>
      <h3>six: {sixes}</h3>

      {run > 50 && <p>Congress You Got 50 runs</p>}

      <h1>Score: {run} </h1>
      <button className="btn" onClick={handleSingles}>
        Single
      </button>
      <button className="btn" onClick={handleFourRuns}>
        Four
      </button>
      <button className="btn" onClick={handleSixRuns}>
        Six
      </button>
    </div>
  );
}