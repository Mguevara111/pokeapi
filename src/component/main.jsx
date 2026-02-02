import React from "react";
import { useState } from "react";
import './main.css';


export function Main({handlechangeroute}){
    const [seebtn,setSeebtn]=useState(false);

    const handleseebtn=()=>{
        setSeebtn(true)
    }

    return(
        <section className="mainhistory">
            {!seebtn?<div className="maininner" onAnimationEnd={handleseebtn}>
                {/* <h2>Pokemon</h2> */}
                <p>
                    "Since time immemorial, 
                    creatures of incredible power have shared our world. 
                    From the highest peaks to the deepest oceans, 
                    they command the very elements of nature. 
                    Hidden in the tall grass, 
                    they await those destined for greatness. 
                    A new era dawning, 
                    and the path of a Master begins here. 
                    Do you have the courage to uncover the secrets of the ancient power?"
                </p>
                <p>
                    "One world. Infinite legends. 
                    The Pokémon are the soul of our planet, 
                    living symbols of elemental might. 
                    Master their abilities, earn their loyalty, 
                    and they shall grant you the power to change the world. 
                    Prepare your spirit, 
                    Trainer—your quest for glory has finally begun."
                </p>
                
            </div>:
            <button className="maininner__btn" onClick={()=>handlechangeroute('menu')}>START ADVENTURE</button>
            }
        </section>
    );
}