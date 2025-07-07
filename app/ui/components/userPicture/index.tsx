"use client";

import { Story } from "@/app/lib/types";
import { getLatestFileUrlOtherUserBeforeMaxAge } from "@/app/szandra/images/fetch-action";
import { Image, Modal, ModalContent, ModalHeader, useDisclosure } from "@heroui/react";
import { useEffect, useState } from "react";
import { setThemeColor } from "../../utils/theme";

export default function UserPicture({ userId }: { userId: string }) {
    const [stories, setUrl] = useState<Story[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const maxStoryAge = 24 * 60 * 60; // 24 hours in seconds

    const handleImageClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!stories) return;
        const rect = (event.target as HTMLElement).getBoundingClientRect();
        const clickX = event.clientX - rect.left; // X position within the element
        if (clickX > rect.width / 2) {
            if (currentIndex < stories.length - 1) {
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
        setThemeColor("#ffffff"); // Set theme color to white when closing the story
    }

    const handleOpen = () => {
        if (stories && stories.length > 0) {
            setCurrentIndex(0);
            setIsLoading(true);
            onOpen();
            setThemeColor("#000000"); // Set theme color to black when opening the story
        }
    }

    const getFromCache = () => {
        const cachedUrl = localStorage.getItem(`story-${userId}`);
        if (cachedUrl) {
            return JSON.parse(cachedUrl) as Story[];
        }
        return null;
    }

    const handleFetchStories = async () => {
        const result = await getLatestFileUrlOtherUserBeforeMaxAge(userId, maxStoryAge); // 24 hours in seconds
        if (result.length > 0) {
            setUrl(result);
            cacheStories(result);
        } else {
            setUrl([]);
        }
    }

    const cacheStories = (stories: Story[]) => {
        if (stories && stories.length > 0) {
            console.log(`Caching ${stories.length} stories for user ${userId}`);
            localStorage.setItem(`story-${userId}`, JSON.stringify(stories));
        } else {
            localStorage.removeItem(`story-${userId}`);
        }
    }

    const handleCacheStories = () => {
        const cachedStories = getFromCache();
        if (cachedStories) {
            const validStories = cachedStories.filter(story => {
                const storyDate = new Date(story.createdAt);
                const now = new Date();
                return now.getTime() - storyDate.getTime() < maxStoryAge;
            });
            setUrl(validStories);
        }
    }

    useEffect(() => {
        handleCacheStories();
        handleFetchStories();

    }, [userId]);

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
                            {stories?.map((_, index) => (
                                <div
                                    key={index}
                                    className={`transition-all duration-300 ${index === currentIndex ? "bg-white" : "bg-gray-400"} h-1`}
                                    style={{
                                        width: `${100 / stories.length}%`,
                                        marginRight: index < stories.length - 1 ? "2px" : "0"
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
                        {stories && stories.length > 0 && (
                            <Image
                                src={stories[currentIndex].url}
                                alt="Story"
                                className="h-[80vh] max-w-full object-contain mx-auto"
                                isLoading={isLoading}
                                onLoad={() => setIsLoading(false)}
                            />
                        )}
                    </div>
                </ModalContent>
            </Modal>

            <span onClick={handleOpen}>
                <div
                    className={`h-26 w-26 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer${stories.length > 0 ? " p-1" : ""}`}
                >
                    <Image
                        src={userId?.toLowerCase() + "-pf.jpeg"}
                        alt="Szandra"
                        className="transition-all duration-300 rounded-full w-24 h-24 object-cover"
                        width={96}
                        height={96}
                    />
                </div>
            </span>
        </>
    )
}