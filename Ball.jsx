const Ball = (props) => {
  return (
    <button
      style={{ backgroundColor: props.color }}
      className={props.on ? "on" : undefined}
      onClick={() => props.ballToggle(props.id)}
    >    
    </button>
  );
};

export default Ball;
