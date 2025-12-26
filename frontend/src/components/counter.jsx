import { useState } from "react";
function Count(){
    const [Value,setValue]=useState(0);
    return(
        <>
        <p>Count:{Value}</p>
        <button onClick={()=>setValue(Value+1)}>Increase</button>
        <button onClick={()=>setValue(Value-1)}>Decrease</button>

        </>
    );
}
export default Count;