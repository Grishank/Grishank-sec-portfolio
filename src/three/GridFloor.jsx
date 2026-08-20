export default function GridFloor() {
  return (
    <group position={[0, -3.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper
        args={[40, 40, "#0E7490", "#10141D"]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh>
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial color="#08090B" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
