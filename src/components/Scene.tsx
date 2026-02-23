import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import * as THREE from 'three'
import { Grid } from './Grid'
import { BuildingSystem } from './BuildingSystem'
import { ChallengeGhosts } from './ChallengeGhosts'
import { DEFAULT_GRID_SIZE } from '../constants'
import { useStore } from '../store/useStore'

function SceneEnvironment() {
  const gridSize = useStore((s) => s.gridSize)
  const mode = useStore((s) => s.mode)
  const isCameraMode = mode === 'camera'

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[gridSize, gridSize * 1.5, gridSize * 0.8]}
        intensity={1.0}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-gridSize}
        shadow-camera-right={gridSize}
        shadow-camera-top={gridSize}
        shadow-camera-bottom={-gridSize}
        shadow-camera-near={0.5}
        shadow-camera-far={gridSize * 4}
        shadow-bias={-0.001}
      />
      <hemisphereLight
        args={['#87CEEB', '#4A6741', 0.3]}
      />
      <OrbitControls
        mouseButtons={{
          LEFT: isCameraMode ? THREE.MOUSE.ROTATE : (undefined as unknown as THREE.MOUSE),
          MIDDLE: THREE.MOUSE.DOLLY,
          RIGHT: THREE.MOUSE.ROTATE,
        }}
        minDistance={5}
        maxDistance={100}
        maxPolarAngle={Math.PI / 2 - 0.05}
        target={[gridSize / 2, 0, gridSize / 2]}
        enableDamping
        dampingFactor={0.08}
      />
      <Environment preset="city" environmentIntensity={0.3} />
      <fog attach="fog" args={['#87CEEB', gridSize * 2, gridSize * 4]} />
    </>
  )
}

export function Scene() {
  return (
    <Canvas
      camera={{
        position: [DEFAULT_GRID_SIZE * 0.8, DEFAULT_GRID_SIZE * 0.6, DEFAULT_GRID_SIZE * 0.8],
        fov: 50,
        near: 0.1,
        far: 1000,
      }}
      shadows
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
    >
      <SceneEnvironment />
      <Grid />
      <BuildingSystem />
      <ChallengeGhosts />
    </Canvas>
  )
}
