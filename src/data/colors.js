export const PRESET_COLORS = {
    Classic: [
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Black', hex: '#111111' },
        { name: 'Navy', hex: '#1D2A44' },
        { name: 'Red', hex: '#D72638' },
        { name: 'Grey', hex: '#8C8C8C' },
    ],
    Vibrant: [
        { name: 'Electric Blue', hex: '#0055FF' },
        { name: 'Neon Green', hex: '#39FF14' },
        { name: 'Hot Pink', hex: '#FF1493' },
        { name: 'Orange', hex: '#FF6B00' },
        { name: 'Purple', hex: '#8A2BE2' },
    ],
    Earth: [
        { name: 'Tan', hex: '#D2B48C' },
        { name: 'Brown', hex: '#8B4513' },
        { name: 'Olive', hex: '#556B2F' },
        { name: 'Cream', hex: '#FFFDD0' },
        { name: 'Rust', hex: '#B7410E' },
    ],
    Special: [
        { name: 'Metallic Gold', hex: '#D4AF37' },
        { name: 'Metallic Silver', hex: '#C0C0C0' },
        { name: 'Pastel Blue', hex: '#AEC6CF' },
        { name: 'Mint', hex: '#98FF98' },
        { name: 'Rose', hex: '#FF007F' },
    ],
};

// Flattened for easy lookup
export const ALL_COLORS = Object.values(PRESET_COLORS).flat().reduce((acc, color) => {
    acc[color.hex.toUpperCase()] = color.name;
    return acc;
}, {});
