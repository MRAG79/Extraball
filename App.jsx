import { useState } from "react";
import ballsData from "./balls";
import Ball from "./Ball";

export default function App() {
  const [balls, setBalls] = useState(ballsData);

  const ballToggle = (id) => {
    setBalls(prevBalls => prevBalls.map(
        item => {
            return item.id === id ? {...item, on: !item.on} : item
        }
    ))
  };

  const showBalls = balls.map((ball) => (
    <Ball on={ball.on} id={ball.id} key={ball.id} color={ball.color} ballToggle={ballToggle} />
  ));

  return (
    <main>
      <div className="ball-container">{showBalls}</div>
      <div>
      </div>
    </main>
  );
}
