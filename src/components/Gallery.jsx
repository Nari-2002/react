import React from 'react'
import { useState } from 'react'

function Gallery() {
    const [ind,setInd]=useState(0);
    const images =[
        "https://tse3.mm.bing.net/th/id/OIP.urPtbsUJ9CjeSb1CGmR0gQHaEK?pid=Api&P=0&h=180",
        "https://tse3.mm.bing.net/th/id/OIP.SIyDXCarMIqwlLwdJrya9gHaE8?pid=Api&P=0&h=180",
        "https://tse2.mm.bing.net/th/id/OIP.IDgbeCCTV9Yuv2LSAHPCXgHaEK?pid=Api&P=0&h=180",
    ]
    function next(ind){ 
        if(ind==images.length-1){
            setInd(0)
            return
        }
        setInd(ind+1)
    }
    function preview(ind){
        if(ind==0){
            setInd(images.length-1)
            return
        }
        setInd(ind-1)
    }
  return (

    <div>
        {
            // images.map((img,i)=)
        }
        <div>
            
            <button onClick={()=>next(ind)}>&lt;</button>
            <img src={images[ind]} height={300} width={400}/>
            <button onClick={()=>preview(ind)}>&gt;</button>
        </div>
    </div>
  )
}

export default Gallery