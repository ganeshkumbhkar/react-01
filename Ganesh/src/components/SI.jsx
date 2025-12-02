import { useState } from "react"

function SI()
{
    const[p,setP] = useState(0)
    const[r,setR] = useState(0)
    const[t,setT] = useState(0)
    const[res,setRes] = useState(0)
    function enterP(e)
    {
     setP(e.target.value)
    }
    function enterR(e)
    {
        setR(e.target.value)
    }
    function enterT(e)
    {
        setT(e.target.value)
    }
    function calc(e)
    {
        var si = (parseFloat(p)*parseFloat(r)*parseFloat(t))/100
        setRes(si)
        e.preventDefault()
    }
    return(<div>
     <form>
         <input type="text" onChange={enterP} placeholder="Enter P"  />
         <br/>
         <input type="text" onChange={enterR} placeholder="Enter R"  />
         <br/>
         <input type="text" onChange={enterT} placeholder="Enter T"  />
         <br/>
         <input type="submit" value="SI" onClick={calc} />
     </form>
      {res}

    </div>)
}
export default SI;