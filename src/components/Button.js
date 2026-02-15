function Button(props) {
  return (
    <button
      style={{
        backgroundColor: props.color,
        color: "white",
        padding: "10px 20px",
        border: "none",
        margin: "10px",
        cursor: "pointer"
      }}
    >
      {props.label}
    </button>
  );
}

export default Button;
