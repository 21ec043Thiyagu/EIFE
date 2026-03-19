import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, useGLTF } from '@react-three/drei';
import clsx from 'clsx';

function Shoe({ zoneColors, ...props }) {
    const ref = useRef();

    // Notice we now load directly from the local public folder!
    // This bypasses ALL network DNS errors permanently.
    const { nodes, materials } = useGLTF('/sneaker.glb');

    return (
        <group ref={ref} {...props} dispose={null}>
            <mesh geometry={nodes.shoe.geometry} material={materials.laces} material-color={zoneColors.laces} />
            <mesh geometry={nodes.shoe_1.geometry} material={materials.mesh} material-color={zoneColors.upper} />
            <mesh geometry={nodes.shoe_2.geometry} material={materials.caps} material-color={zoneColors.midsole} />
            <mesh geometry={nodes.shoe_3.geometry} material={materials.inner} material-color={zoneColors.tongue} />
            <mesh geometry={nodes.shoe_4.geometry} material={materials.sole} material-color={zoneColors.sole} />
            <mesh geometry={nodes.shoe_5.geometry} material={materials.stripes} material-color={zoneColors.midsole} />
            <mesh geometry={nodes.shoe_6.geometry} material={materials.band} material-color={zoneColors.midsole} />
            <mesh geometry={nodes.shoe_7.geometry} material={materials.patch} material-color={zoneColors.tongue} />
        </group>
    );
}

// Preload the local model to prevent React Susperse flashing
useGLTF.preload('/sneaker.glb');

export default function SneakerCanvas({
    zoneColors,
    isFlipped = false,
    className = ''
}) {
    return (
        <div className={clsx("w-full h-full min-h-[400px] flex items-center justify-center relative", className)}>
            <Canvas
                shadows
                camera={{ position: [0, 0, 2.5], fov: 45 }}
                className={clsx(
                    "w-full h-full max-w-3xl transition-transform duration-500 cursor-grab active:cursor-grabbing",
                    isFlipped && "scale-x-[-1]"
                )}
            >
                <ambientLight intensity={0.7} />
                <spotLight intensity={0.5} angle={0.1} penumbra={1} position={[10, 15, 10]} castShadow />

                <Suspense fallback={null}>
                    <Shoe zoneColors={zoneColors} />
                    <Environment preset="city" />
                    <ContactShadows position={[0, -0.8, 0]} opacity={0.6} scale={10} blur={2.5} far={4} />
                </Suspense>

                <OrbitControls
                    enablePan={false}
                    enableZoom={true}
                    minDistance={1.5}
                    maxDistance={4}
                    autoRotate={true}
                    autoRotateSpeed={0.5}
                />
            </Canvas>
        </div>
    );
}
