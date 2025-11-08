import { useState,useEffect } from "react";


    function useCurrenceHook(currency){
     const [data,setDate]=useState({})
        useEffect(()=>{
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
    .then((res)=>res.json())
    .then((res)=>setDate(res[currency])).catch((err)=>  console.error("Error fetching currency data:", err));
    },[currency]);
    return data;
}

export default useCurrenceHook;