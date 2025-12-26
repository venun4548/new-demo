import {useState} from "react";
function Form(){
    const [name, setName]=useState("");
    return (
        <>
        <input type="text"  placeholder="Enter name"onChange={(e)=>setName(e.target.value)} />
        <hr/>
        <input type="password"placeholder="Enter password"/>
        <hr/>
        <input type="email" placeholder="Enter email"/>
        </>
    )
}
export default Form;