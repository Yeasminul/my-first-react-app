import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns]=useState(0);
    const [sixes, setSixes] = useState(0);
    const [fours, setFours]= useState(0);


    const handleSingle = () =>{
        
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);


    }

    const handleFour = () =>{
        const updatedRuns = runs + 4;
        const updateFours = fours + 1;
        setFours(updateFours);
        setRuns(updatedRuns);
    }

    const handleSix = () =>{
        const updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(updatedRuns);
    }

    return(
        <div>
            <h1>This is a Game</h1>
            <h3>Player: Bangladeshi Batsman</h3>
            <h4>six:{sixes}</h4>
            <h4>four:{fours}</h4>
            {
                runs > 50 && <h2>Your Score: 50</h2>
               
            }
            {
                 runs > 100 && <h2>Your Score: 100</h2>
            }
            <h1>Score:{runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}