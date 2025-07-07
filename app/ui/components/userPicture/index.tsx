"use client";

import { Story } from "@/app/lib/types";
import { Image, Modal, ModalContent, ModalHeader, useDisclosure } from "@heroui/react";
import { useEffect, useState } from "react";
import { setThemeColor } from "../../utils/theme";
import { getAllUsers } from "@/app/actions/auth";
import { getLatestFileUrlBeforeMaxAge } from "@/app/szandra/images/fetch-action";

export default function UserPicture() {
    const [currentStories, setCurrentStories] = useState<Story[]>([]);
    const [allStories, setAllStories] = useState<Story[]>([]);
    const [allUsers, setAllUsers] = useState<{ userId: string }[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const maxStoryAge = 24 * 60 * 60; // 24 hours in seconds

    // Helper: get stories for a user
    const getUserStories = (userId: string) =>
        allStories.filter(story => story.userId === userId);

    // Helper: does user have a story?
    const hasStory = (userId: string) => {
        getUserStories(userId).length > 0;
    }

    const handleImageClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!currentStories) return;
        const rect = (event.target as HTMLElement).getBoundingClientRect();
        const clickX = event.clientX - rect.left; // X position within the element
        if (clickX > rect.width / 2) {
            if (currentIndex < currentStories.length - 1) {
                setCurrentIndex(currentIndex + 1);
                setIsLoading(true);
            } else {
                setCurrentIndex(0); // Loop back to the first image
                handleClose(); // Close the modal if at the end
            }
        } else {
            if (currentIndex > 0) {
                setCurrentIndex(currentIndex - 1);
                setIsLoading(true);
            }
        }
    }

    const handleClose = () => {
        setCurrentIndex(0);
        onOpenChange();
        setThemeColor("rgb(207, 250, 254)"); // Set theme color to white when closing the story
    }

    const handleOpen = (userId: string) => {
        if (allStories.length === 0) return;

        const stories = allStories.filter(story => story.userId === userId);
        setThemeColor("#000000");
        setCurrentIndex(0);
        setCurrentStories(stories);
        setIsLoading(true);
        onOpen();
    }

    const getFromCache = () => {
        const cachedUrl = localStorage.getItem(`stories`);
        if (cachedUrl) {
            return JSON.parse(cachedUrl) as Story[];
        }
        return null;
    }

    const handleFetchStories = async () => {
        const result = await getLatestFileUrlBeforeMaxAge(maxStoryAge); // 24 hours in seconds
        if (result.length === 0) return setAllStories([]);

        setAllStories(result);
        cacheStories(result);
    }

    const cacheStories = (stories: Story[]) => {
        if (stories && stories.length > 0) {
            localStorage.setItem(`stories`, JSON.stringify(stories));
        } else {
            localStorage.removeItem(`stories`);
        }
    }

    const handleCacheStories = () => {
        const cachedStories = getFromCache();
        if (!cachedStories) return;

        const validStories = cachedStories.filter(story => {
            const storyDate = new Date(story.createdAt);
            const now = new Date();
            return now.getTime() - storyDate.getTime() < maxStoryAge;
        });

        setAllStories(validStories);
    }

    const fetchAllUsers = async () => {
        console.log("Fetching all users");
        const users = await getAllUsers();
        setAllUsers(users.map(userId => ({ userId })));
    }

    useEffect(() => {
        fetchAllUsers();
        handleCacheStories();
        handleFetchStories();
    }, []);

    return (
        <>
            <Modal
                isOpen={isOpen}
                onOpenChange={handleClose}
                size="full"
                className="bg-black"
                motionProps={{
                    variants: {
                        enter: {
                            y: 0,
                            opacity: 1,
                            transition: {
                                duration: 0.3,
                                ease: "easeOut",
                            },
                        },
                        exit: {
                            y: -20,
                            opacity: 0,
                            transition: {
                                duration: 0.2,
                                ease: "easeIn",
                            },
                        },
                    },
                }}
            >
                <ModalContent className="w-screen h-screen flex items-center justify-center bg-black">
                    <ModalHeader className="text-white w-full flex flex-col items-center">
                        <h1 className="text-2xl font-bold mb-4 m-0">Story</h1>
                        <div className="flex items-center justify-between w-full h-8 rounded-lg overflow-hidden">
                            {currentStories?.map((_, index) => (
                                <div
                                    key={index}
                                    className={`transition-all duration-300 ${index === currentIndex ? "bg-white" : "bg-gray-400"} h-1`}
                                    style={{
                                        width: `${100 / currentStories.length}%`,
                                        marginRight: index < currentStories.length - 1 ? "2px" : "0"
                                    }}
                                    onClick={() => {
                                        setCurrentIndex(index);
                                        setIsLoading(true);
                                    }}
                                />
                            ))}
                        </div>
                    </ModalHeader>
                    <div onClick={handleImageClick}>
                        {currentStories && currentStories.length > 0 && (
                            <Image
                                src={currentStories[currentIndex].url}
                                alt="Story"
                                className="h-[80vh] max-w-full object-contain mx-auto"
                                isLoading={isLoading}
                                onLoad={() => setIsLoading(false)}
                            />
                        )}
                    </div>
                </ModalContent>
            </Modal>

            <div className="relative z-10 flex flex-col items-center w-full pt-2">
                <h1 className="text-3xl font-semibold mb-4 text-center">Thijmen & Szandra</h1>
                <div className="flex items-center justify-center w-full max-w-xs mb-2 mt-2 relative">
                    <span onClick={() => handleOpen(allUsers[0].userId)}>
                        <div
                            className={`h-24 w-24 rounded-full flex items-center justify-center ${allStories.filter(x => x.userId != allUsers[0]?.userId).length > 0 ? "bg-pink-500" : ""}`}
                        >
                            <Image
                                src="thijmen-pf.jpeg"
                                alt="Szandra"
                                className="transition-all duration-300 rounded-full w-22 h-22 object-cover"
                                width={90}
                                height={90}
                            />
                        </div>
                    </span>
                    <div className="flex flex-col items-center mx-4">
                        <div className="flex items-center">
                            <div className="border-t-2 border-dashed border-pink-400 w-10" />
                            <svg className="mx-2" width={24} height={24} fill="none" viewBox="0 0 24 24">
                                <path d="M12 21s-6.5-5.2-9-8.4C-1.5 8.5 2.5 3 7.5 5.7 9.2 6.6 12 9.2 12 9.2s2.8-2.6 4.5-3.5C21.5 3 25.5 8.5 21 12.6c-2.5 3.2-9 8.4-9 8.4z" fill="#EC4899" />
                            </svg>

                            <div className="border-t-2 border-dashed border-pink-400 w-10" />
                        </div>
                        <span className="text-pink-400 text-xs mt-1">1000km</span>
                    </div>
                    <span onClick={() => handleOpen(allUsers[1].userId)}>
                        <div
                            className={`h-24 w-24 rounded-full flex items-center justify-center ${allStories.filter(x => x.userId != allUsers[1]?.userId).length > 0 ? "bg-pink-500" : ""}`}
                        >
                            <Image
                                src="szandra-pf.jpeg"
                                alt="Szandra"
                                className="transition-all duration-300 rounded-full w-22 h-22 object-cover"
                                width={90}
                                height={90}
                            />
                        </div>
                    </span>
                </div>
            </div>
        </>
    )
}