import React, { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";
import Die from "./Die";
import "./index.css";

export default function App() {
    const [dice, setDice] = useState(generateAllNewDice());
    const [gameWon, setGameWon] = useState(false);
    const [showWinMessage, setShowWinMessage] = useState(false);
    const [winAnimation, setWinAnimation] = useState(false);
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    // Track window size for confetti
    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Generate a single die
    function generateDie() {
        return {
            value: Math.ceil(Math.random() * 6),
            isHeld: false,
            id: nanoid(),
        };
    }

    // Generate all new dice for fresh game
    function generateAllNewDice() {
        return new Array(10).fill(0).map(() => generateDie());
    }

    // Check win condition whenever dice change
    useEffect(() => {
        if (dice.length === 0) return;
        
        const allHeld = dice.every(die => die.isHeld === true);
        const firstValue = dice[0].value;
        const allSameValue = dice.every(die => die.value === firstValue);
        const tenzies = allHeld && allSameValue;
        
        if (tenzies && !gameWon) {
            setGameWon(true);
            setShowWinMessage(true);
            setWinAnimation(true);
            console.log("🎲 TENZIES! YOU WON! 🎉");
            
            // Auto-hide win message after 3 seconds
            setTimeout(() => {
                setShowWinMessage(false);
            }, 3000);
            
            // Remove animation after 1 second
            setTimeout(() => {
                setWinAnimation(false);
            }, 1000);
        } else if (!tenzies && gameWon) {
            setGameWon(false);
            setWinAnimation(false);
        }
    }, [dice, gameWon]);

    // Hold/unhold a specific die
    function holdDie(id) {
        if (gameWon) return; // Game is finished, no more holding
        
        setDice(prevDice =>
            prevDice.map(die =>
                die.id === id ? { ...die, isHeld: !die.isHeld } : die
            )
        );
    }

    // Roll dice (or start new game if won)
    function rollDice() {
        if (gameWon) {
            // Start a completely new game
            setDice(generateAllNewDice());
            setGameWon(false);
            setWinAnimation(false);
            setShowWinMessage(false);
            return;
        }
        
        // Normal roll: only roll dice that are NOT held
        setDice(prevDice =>
            prevDice.map(die => {
                if (die.isHeld) {
                    return die; // Keep held dice unchanged
                } else {
                    return {
                        ...die,
                        value: Math.ceil(Math.random() * 6),
                        id: die.id // Keep same ID, update value
                    };
                }
            })
        );
    }

    // Create die elements
    const diceElements = dice.map(dieObj => (
        <Die
            key={dieObj.id}
            value={dieObj.value}
            isHeld={dieObj.isHeld}
            onHold={() => holdDie(dieObj.id)}
        />
    ));

    const buttonText = gameWon ? "🎉 NEW GAME 🎉" : "🎲 ROLL DICE";
    const buttonClass = gameWon ? "roll-dice won" : "roll-dice";

    return (
        <>
            {gameWon && (
                <Confetti
                    width={windowSize.width}
                    height={windowSize.height}
                    recycle={false}
                    numberOfPieces={500}
                    gravity={0.2}
                    colors={['#59E391', '#FFD700', '#FF6B6B', '#4A90E2', '#FF9F4A']}
                />
            )}
            <main className={winAnimation ? "win-glow" : ""}>
                <h1 className="title">🎲 TENZIES</h1>
                <p className="instructions">
                    ⚡ Hold dice • Roll until all 10 match! ⚡
                </p>
                
                {showWinMessage && (
                    <div className="win-message">
                        ✨ YOU GOT TENZIES! ✨
                    </div>
                )}
                
                <div className="dice-container">
                    {diceElements}
                </div>
                
                <button 
                    className={buttonClass} 
                    onClick={rollDice}
                >
                    {buttonText}
                </button>
                
                <div className="reset-info">
                    {gameWon ? (
                        "🥳 You won! Click New Game to play again"
                    ) : (
                        "💡 Click dice to hold • Roll until all dice show the same number"
                    )}
                </div>
            </main>
        </>
    );
}