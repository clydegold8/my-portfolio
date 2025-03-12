"use client"
import { useState } from "react";

export default function HueRangeSelector(){

      const [rangeValue, setRangeValue] = useState(0);
    
      const changeValue = (data: React.ChangeEvent<HTMLInputElement>) => {
        document.querySelector("html")?.style.setProperty("--data-hue",`${data.target.value}` );
        document.querySelector("html")?.style.setProperty("--data-image-color", `${data.target.value}deg` );
        setRangeValue(+data.target.value)
      }

    return(
        <input onChange={changeValue} type="range" min={0} max="100" value={rangeValue} className="range" />
    )
}