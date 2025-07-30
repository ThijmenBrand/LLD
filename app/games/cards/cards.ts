export interface Card {
    backText: string;
    frontText: string;
    imageUrl: string;
    isFlipped?: boolean;
}


export const positions: Card[] = [
    { backText: '1', frontText: 'Doggy', imageUrl: '/cards/doggy.png' },
    { backText: '2', frontText: 'Missionary', imageUrl: '/cards/missionary.png' },
];