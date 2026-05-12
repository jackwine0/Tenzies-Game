import React from "react";

export default function Die({ value, isHeld, onHold }) {
    const dieStyle = {
        backgroundColor: isHeld ? "#59E391" : "#FFFFFF",
        boxShadow: isHeld 
            ? "0 8px 18px rgba(0, 0, 0, 0.2), 0 0 0 2px #2c7a47 inset" 
            : "0 8px 18px rgba(0, 0, 0, 0.15), 0 2px 0 rgba(0,0,0,0.05) inset",
        width: "90px",
        height: "90px",
        borderRadius: "20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "transform 0.12s ease, box-shadow 0.2s, background-color 0.2s",
        border: "none",
        fontWeight: "bold",
        transform: "scale(1)"
    };

    const handleClick = () => {
        if (onHold) {
            onHold();
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
        }
    };

    return (
        <button
            className="die-face"
            style={dieStyle}
            onClick={handleClick}
            onKeyPress={handleKeyPress}
            aria-label={`Die shows ${value}, ${isHeld ? "held" : "free"}`}
            role="button"
            tabIndex={0}
        >
            <h2 style={{ 
                fontSize: "2.8rem", 
                fontWeight: 800, 
                color: "#1f2f3e",
                textShadow: "1px 1px 0 rgba(0,0,0,0.05)",
                margin: 0,
                lineHeight: 1
            }}>
                {value}
            </h2>
        </button>
    );
}