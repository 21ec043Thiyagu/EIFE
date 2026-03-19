import React from 'react';

export default function LivePreview({ zoneColors }) {
    // A miniaturized version of the sneaker for preview
    return (
        <div className="bg-zinc-800 rounded-xl p-3 flex items-center justify-center shadow-inner border border-zinc-700 w-full h-[120px]">
            <svg
                viewBox="0 0 800 500"
                className="w-full h-full max-w-[150px]"
                xmlns="http://www.w3.org/2000/svg"
            >
                <g transform="translate(50, 50)">
                    <path style={{ fill: zoneColors.sole }} d="M 50,400 Q 200,420 400,400 Q 600,380 700,350 L 680,380 Q 500,450 100,430 Z" />
                    <path style={{ fill: zoneColors.midsole }} d="M 30,360 Q 200,390 400,370 Q 600,340 720,290 L 700,350 Q 600,380 400,400 Q 200,420 50,400 Z" />
                    <path style={{ fill: zoneColors.upper }} d="M 30,360 Q 150,150 250,100 Q 300,50 400,80 Q 500,100 600,200 Q 680,250 720,290 Q 600,340 400,370 Q 200,390 30,360 Z" />
                    <path style={{ fill: zoneColors.tongue }} d="M 250,100 Q 280,30 350,20 Q 380,40 400,80 Q 300,50 250,100 Z" />
                    <path style={{ fill: zoneColors.laces }} d="M 280,120 L 380,100 M 300,150 L 400,130 M 330,180 L 430,160 M 370,220 L 470,200 M 420,260 L 520,240" strokeWidth="12" strokeLinecap="round" />
                </g>
            </svg>
        </div>
    );
}
