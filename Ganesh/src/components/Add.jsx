import { useState } from "react";

function Add()
{
    const [a,setA]=useState(0);
    const [b,setB]=useState(0);
    const [result,setR]=useState(0);

     function enterA(e)
    {
     setA(e.target.value);
    }

    function enterB(e)
    {
        setB(e.target.value)
    }
    function Total(e)
    {
       var res=(parseInt(a) + parseInt(b))
       setR(res);
        e.preventDefault();
    }
      return(<div>
     <form>
         <input type="text" onChange={enterA} placeholder="Enter a"  />
         <br/>
         <input type="text" onChange={enterB} placeholder="Enter b"  />
         <br/>
         
         <input type="submit" value="SI" onClick={Total} />
     </form>
      {result}

    </div>)
}
export default Add;