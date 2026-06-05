export default function FloatingScene() {
  const orbs = [
    { size: 320, top: '10%', left: '5%', delay: '0s', duration: '8s', opacity: 0.06 },
    { size: 200, top: '60%', left: '70%', delay: '2s', duration: '10s', opacity: 0.05 },
    { size: 150, top: '30%', left: '80%', delay: '1s', duration: '7s', opacity: 0.07 },
    { size: 100, top: '75%', left: '20%', delay: '3s', duration: '9s', opacity: 0.05 },
    { size: 80, top: '15%', left: '55%', delay: '1.5s', duration: '6s', opacity: 0.06 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {orbs.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            background: `radial-gradient(circle at 30% 30%, rgba(200,162,255,${orb.opacity * 2}), rgba(164,107,255,${orb.opacity}) 50%, transparent 70%)`,
            filter: 'blur(40px)',
            animation: `float ${orb.duration} ease-in-out infinite`,
            animationDelay: orb.delay,
          }}
        />
      ))}
    </div>
  );
}