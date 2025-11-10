"use client";

import { useEffect, useState } from "react";

interface ProgressBarProps {
    value: number;
}

export default function ProgressBar({ value }: ProgressBarProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timeout = setTimeout(() => setProgress(value), 100); // slight delay for animation
        return () => clearTimeout(timeout);
    }, [value]);

    return (
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}

