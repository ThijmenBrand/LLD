'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function GamesPage() {
    const router = useRouter();

    const handleGameClick = (gameRoute: string) => {
        router.push(gameRoute);
    };

    const gameCardVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0 },
        hover: {
            scale: 1.02,
            y: -5,
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
        },
        tap: { scale: 0.98 }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <main className="relative p-5 flex flex-col min-h-screen overflow-x-hidden">
            <div className='flex-1 overflow-y-auto'>
                {/* Header section */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[260px] bg-green-100 rounded-b-[30px] z-0" />

                <div className="relative z-10 pt-20">
                    <motion.h1
                        className="text-3xl font-semibold mb-4 text-center"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        Games
                    </motion.h1>
                    <motion.p
                        className="text-center text-gray-600 mb-8"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Choose a game to play!
                    </motion.p>

                    <motion.div
                        className="space-y-4"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div
                            className="bg-white p-6 rounded-lg shadow-sm cursor-pointer border-2 border-transparent hover:border-purple-200 transition-colors"
                            variants={gameCardVariants}
                            whileHover="hover"
                            whileTap="tap"
                            onClick={() => handleGameClick('/games/cards')}
                        >
                            <div className="flex items-center space-x-4">
                                <div className="text-3xl">🎲</div>
                                <div>
                                    <h2 className="text-lg font-medium mb-1">Dice Game</h2>
                                    <p className="text-gray-600">Roll dice with configurable sides</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="bg-white p-6 rounded-lg shadow-sm cursor-pointer border-2 border-transparent hover:border-blue-200 transition-colors opacity-50"
                            variants={gameCardVariants}
                        >
                            <div className="flex items-center space-x-4">
                                <div className="text-3xl">🎯</div>
                                <div>
                                    <h2 className="text-lg font-medium mb-1">Target Game</h2>
                                    <p className="text-gray-600">Coming soon...</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="bg-white p-6 rounded-lg shadow-sm cursor-pointer border-2 border-transparent hover:border-green-200 transition-colors opacity-50"
                            variants={gameCardVariants}
                        >
                            <div className="flex items-center space-x-4">
                                <div className="text-3xl">🃏</div>
                                <div>
                                    <h2 className="text-lg font-medium mb-1">Card Game</h2>
                                    <p className="text-gray-600">Coming soon...</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}