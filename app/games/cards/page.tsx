"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Card, positions } from "./cards";

export default function DicePage() {
    const [selectedCard, setSelectedCard] = useState<Card | null>(null);
    const [isFlipping, setIsFlipping] = useState<boolean>(false);

    const generateRandomCard = () => {
        if (isFlipping) return;

        const randomIndex = Math.floor(Math.random() * positions.length);
        const randomCard = positions[randomIndex];

        setSelectedCard(randomCard);
        setIsFlipping(true);

        // Automatically flip the card after a short delay
        setTimeout(() => {
            setSelectedCard(prev => prev ? { ...prev, isFlipped: true } : null);
            setIsFlipping(false);
        }, 1000);
    };

    const resetGame = () => {
        setSelectedCard(null);
        setIsFlipping(false);
    };

    return (
        <main className="relative p-5 flex flex-col min-h-screen overflow-x-hidden bg-gradient-to-br from-blue-50 to-purple-50">
            <div className='flex-1 overflow-y-auto'>
                {/* Header section */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[260px] bg-gradient-to-br from-blue-200 to-purple-200 rounded-b-[30px] z-0" />

                <div className="relative z-10 pt-20">
                    <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">🃏 Card Game</h1>

                    <div className="space-y-8">
                        {/* Controls */}
                        <div className="bg-white rounded-xl p-6 shadow-lg">
                            <div className="flex flex-col gap-4 items-center justify-center">
                                <motion.button
                                    onClick={generateRandomCard}
                                    disabled={isFlipping}
                                    whileHover={{ scale: isFlipping ? 1 : 1.05 }}
                                    whileTap={{ scale: isFlipping ? 1 : 0.95 }}
                                    className={`px-8 py-4 rounded-lg font-semibold shadow-lg text-white transition-all ${isFlipping
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600'
                                        }`}
                                >
                                    {isFlipping ? 'Drawing Card...' : 'Draw Random Card'}
                                </motion.button>

                                {selectedCard && (
                                    <motion.button
                                        onClick={resetGame}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg transition-colors"
                                    >
                                        Draw New Card
                                    </motion.button>
                                )}
                            </div>
                        </div>

                        {/* Large Card Display */}
                        <div className="flex justify-center">
                            <AnimatePresence mode="wait">
                                {selectedCard ? (
                                    <motion.div
                                        key={selectedCard.frontText}
                                        initial={{ opacity: 0, scale: 0.5, y: 50 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.5, y: -50 }}
                                        className="relative w-64 h-96"
                                    >
                                        <motion.div
                                            className="w-full h-full relative preserve-3d"
                                            animate={{ rotateY: selectedCard.isFlipped ? 180 : 0 }}
                                            transition={{ duration: 0.8, ease: "easeInOut" }}
                                            style={{ transformStyle: 'preserve-3d' }}
                                        >
                                            {/* Front of card (face down) */}
                                            <div
                                                className="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center"
                                                style={{ backfaceVisibility: 'hidden' }}
                                            >
                                                <div className="text-center">
                                                    <div className="text-4xl font-bold text-white mb-4">
                                                        {selectedCard.backText}
                                                    </div>
                                                    <div className="text-6xl">🃏</div>
                                                </div>
                                            </div>

                                            {/* Back of card (face up) */}
                                            <div
                                                className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-2xl shadow-2xl flex items-center justify-center border-4 border-gray-200"
                                                style={{
                                                    backfaceVisibility: 'hidden',
                                                    transform: 'rotateY(180deg)'
                                                }}
                                            >
                                                <div className="text-center p-6">
                                                    <div className="text-4xl font-bold text-purple-600 mb-4">
                                                        {selectedCard.frontText}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>

                                        {/* Pulsing effect while selecting */}
                                        {isFlipping && (
                                            <motion.div
                                                className="absolute inset-0 border-4 border-yellow-400 rounded-2xl pointer-events-none"
                                                animate={{ scale: [1, 1.05, 1], opacity: [1, 0.7, 1] }}
                                                transition={{ duration: 0.5, repeat: Infinity }}
                                            />
                                        )}
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="w-64 h-96 border-4 border-dashed border-gray-300 rounded-2xl flex items-center justify-center bg-gray-50"
                                    >
                                        <div className="text-center text-gray-500">
                                            <div className="text-6xl mb-4">🃏</div>
                                            <p className="text-lg font-medium">
                                                Click "Draw Random Card"<br />to start!
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}