import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      style={{
        margin: "10px",
        padding: "8px 12px",
        cursor: "pointer",
        borderRadius: "5px",
        border: "1px solid #ccc",
        background: "#111",
        color: "#fff"
      }}
    >
      ← Back
    </button>
  );
}

export default BackButton;