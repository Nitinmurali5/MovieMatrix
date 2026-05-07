import React, { Suspense, useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

const Seat = ({ position, status, onSeatClick }) => {
  const [hovered, setHovered] = useState(false);

// Define high-contrast colors based on status (Cinematic Light Theme)
  const getColor = () => {
    switch (status) {
      case 'selected': return '#dc2626'; // Red 600
      case 'occupied': return '#e5e7eb'; // Gray 200 (Subtle)
      case 'available':
      default: return hovered ? '#94a3b8' : '#cbd5e1'; // Slate 400/300
    }
  };

  return (
    <group position={position} onClick={(e) => {
      e.stopPropagation();
      if (status !== 'occupied') onSeatClick();
    }}>
      <Float speed={hovered ? 2 : 0} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh
          onPointerOver={() => status !== 'occupied' && setHovered(true)}
          onPointerOut={() => setHovered(false)}
          castShadow
        >
          <boxGeometry args={[0.8, 0.8, 0.5]} />
          <meshStandardMaterial
            color={getColor()}
            roughness={0.2}
            metalness={0.3}
            emissive={status === 'selected' ? '#991b1b' : '#000'}
            emissiveIntensity={status === 'selected' ? 0.3 : 0}
            transparent={status === 'occupied'}
            opacity={status === 'occupied' ? 0.5 : 1}
          />
        </mesh>
        
        {/* Seat Back */}
        <mesh position={[0, 0, -0.3]} castShadow>
          <boxGeometry args={[0.8, 1.2, 0.2]} />
          <meshStandardMaterial 
            color={getColor()} 
            roughness={0.4} 
            transparent={status === 'occupied'}
            opacity={status === 'occupied' ? 0.5 : 1}
          />
        </mesh>
      </Float>
    </group>
  );
};

const TheaterScene = ({ seats, onSeatClick }) => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 15, 20]} fov={50} />
      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={10}
        maxDistance={30}
      />
      
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <spotLight position={[0, 40, 20]} angle={0.15} penumbra={1} intensity={1} castShadow color="#ffffff" />
      <pointLight position={[-15, 10, -5]} intensity={0.3} color="#dc2626" />
      <pointLight position={[15, 10, -5]} intensity={0.3} color="#3b82f6" />
      
      <group position={[0, 0, 0]}>
        {/* Cinema Screen Section */}
        <mesh position={[0, 5, -10]} rotation={[0, 0, 0]}>
          <planeGeometry args={[22, 11]} />
          <meshStandardMaterial 
            color="#f8fafc" 
            emissive="#3b82f6" 
            emissiveIntensity={0.2}
            metalness={0.8}
            roughness={0.1}
          />
        </mesh>
        
        {/* Screen Content Simulation */}
        <mesh position={[0, 5, -9.95]}>
          <planeGeometry args={[20, 9]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#ffffff" 
            emissiveIntensity={1} 
            transparent 
            opacity={0.8}
          />
        </mesh>

        {/* Screen Light Projection */}
        <rectAreaLight
          width={22}
          height={11}
          intensity={5}
          color="#3b82f6"
          position={[0, 5, -9.8]}
          rotation={[0, Math.PI, 0]}
        />

        {/* Render Seats */}
        <group position={[-5.5, 0, 0]}>
          {seats.map((seat) => (
            <Seat
              key={seat.id}
              position={[seat.x * 1.2, 0, seat.y * 1.5]}
              status={seat.status}
              onSeatClick={() => onSeatClick(seat.id)}
            />
          ))}
        </group>
      </group>
      
      <ContactShadows position={[0, -0.5, 0]} opacity={0.4} scale={40} blur={2.5} far={4.5} />
    </>
  );
};

/**
 * SeatMap3D Component (Cinematic Light Version)
 */
const SeatMap3D = ({ seats, onSeatToggle }) => {
  return (
    <div className="w-full h-[600px] bg-gray-100 rounded-[32px] overflow-hidden relative border border-gray-200 shadow-inner">
      {/* Glossy Overlay Legend */}
      <div className="absolute top-6 left-6 z-10 flex gap-6 text-[10px] font-black uppercase tracking-widest text-gray-500 bg-white/80 backdrop-blur-xl p-4 rounded-2xl border border-gray-200 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-slate-300 rounded-sm"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-600 rounded-sm shadow-[0_0_12px_rgba(220,38,38,0.3)]"></div>
          <span className="text-gray-950">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-200 rounded-sm opacity-50"></div>
          <span>Occupied</span>
        </div>
      </div>
      
      {/* Hall Tag */}
      <div className="absolute top-6 right-6 z-10">
        <div className="bg-white border border-gray-200 px-4 py-2.5 rounded-2xl text-[10px] text-gray-950 uppercase tracking-[0.3em] font-black shadow-sm">
          ONYX CINEMA | <span className="text-red-600">HALL 01</span>
        </div>
      </div>

      {/* Screen Reflection Visual */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
        <div className="w-64 h-[2px] bg-red-600 mb-3 opacity-20 rounded-full mx-auto"></div>
        <div className="text-center text-gray-400 text-[10px] font-black uppercase tracking-[0.5em]">IMAX LASER SCREEN</div>
      </div>

      <Canvas shadows>
        <Suspense fallback={null}>
          <TheaterScene seats={seats} onSeatClick={onSeatToggle} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default SeatMap3D;
