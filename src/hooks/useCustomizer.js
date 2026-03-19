import { useState, useCallback, useEffect } from 'react';

const DEFAULT_COLORS = {
    sole: '#FFFFFF',
    midsole: '#E5E5E5',
    upper: '#111111',
    tongue: '#FFFFFF',
    laces: '#FFFFFF',
};

export function useCustomizer() {
    const [zoneColors, setZoneColors] = useState(() => {
        // Try to load from URL params
        const params = new URLSearchParams(window.location.search);
        const parsedColors = {};
        let hasParams = false;
        for (const [key, value] of Object.entries(DEFAULT_COLORS)) {
            const paramVal = params.get(key);
            if (paramVal) {
                // Validate hex
                if (/^#[0-9A-F]{6}$/i.test('#' + paramVal)) {
                    parsedColors[key] = '#' + paramVal;
                    hasParams = true;
                } else {
                    parsedColors[key] = value;
                }
            } else {
                parsedColors[key] = value;
            }
        }
        return hasParams ? parsedColors : { ...DEFAULT_COLORS };
    });

    const [activeZone, setActiveZone] = useState('upper');
    const [history, setHistory] = useState([zoneColors]);
    const [historyIndex, setHistoryIndex] = useState(0);

    // Update URL whenever colors change
    useEffect(() => {
        const params = new URLSearchParams();
        for (const [key, value] of Object.entries(zoneColors)) {
            params.set(key, value.replace('#', ''));
        }
        const newUrl = `${window.location.pathname}?${params.toString()}`;
        window.history.replaceState({}, '', newUrl);
    }, [zoneColors]);

    const setZoneColor = useCallback((zone, color) => {
        setZoneColors((prev) => {
            const newColors = { ...prev, [zone]: color };

            // Update history buffer (limit to 10)
            setHistory(prevHistory => {
                const newHistory = prevHistory.slice(0, historyIndex + 1);
                newHistory.push(newColors);
                if (newHistory.length > 10) {
                    newHistory.shift();
                    setHistoryIndex(newHistory.length - 1);
                } else {
                    setHistoryIndex(newHistory.length - 1);
                }
                return newHistory;
            });

            return newColors;
        });
    }, [historyIndex]);

    const resetAll = useCallback(() => {
        setZoneColors({ ...DEFAULT_COLORS });
        setHistory([{ ...DEFAULT_COLORS }]);
        setHistoryIndex(0);
    }, []);

    const undo = useCallback(() => {
        if (historyIndex > 0) {
            setHistoryIndex(prev => prev - 1);
            setZoneColors(history[historyIndex - 1]);
        }
    }, [history, historyIndex]);

    const redo = useCallback(() => {
        if (historyIndex < history.length - 1) {
            setHistoryIndex(prev => prev + 1);
            setZoneColors(history[historyIndex + 1]);
        }
    }, [history, historyIndex]);

    const saveDesign = useCallback(() => {
        const designData = JSON.stringify(zoneColors, null, 2);
        const blob = new Blob([designData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'my-sneaker-design.json';
        a.click();
        URL.revokeObjectURL(url);
    }, [zoneColors]);

    const applyPreset = useCallback((presetName) => {
        const presets = {
            "Shadow": { sole: '#111111', midsole: '#111111', upper: '#111111', tongue: '#111111', laces: '#111111' },
            "Fire": { sole: '#111111', midsole: '#FFFFFF', upper: '#D72638', tongue: '#D72638', laces: '#FF6B00' },
            "Ocean": { sole: '#FFFFFF', midsole: '#E5E5E5', upper: '#0055FF', tongue: '#AEC6CF', laces: '#FFFFFF' },
            "Classic White": { ...DEFAULT_COLORS }
        };

        if (presets[presetName]) {
            setZoneColors(presets[presetName]);
            setHistory(prev => [...prev.slice(0, historyIndex + 1), presets[presetName]].slice(-10));
            setHistoryIndex(prev => Math.min(prev + 1, 9));
        }
    }, [historyIndex]);

    return {
        zoneColors,
        activeZone,
        setActiveZone,
        setZoneColor,
        resetAll,
        saveDesign,
        undo,
        redo,
        canUndo: historyIndex > 0,
        canRedo: historyIndex < history.length - 1,
        applyPreset
    };
}
