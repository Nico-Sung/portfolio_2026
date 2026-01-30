'use client';

export const AnimatedBlobs = () => {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute rounded-full blur-[200px] opacity-[0.08]"
          style={{
            width: '600px',
            height: '600px',
            background: '#CCFF00',
            top: '10%',
            left: '5%',
            animation: 'blob-float-1 20s ease-in-out infinite alternate',
          }}
        />
        <div
          className="absolute rounded-full blur-[150px] opacity-[0.06]"
          style={{
            width: '400px',
            height: '400px',
            background: '#CCFF00',
            bottom: '20%',
            right: '10%',
            animation: 'blob-float-2 25s ease-in-out infinite alternate',
          }}
        />
        <div
          className="absolute rounded-full blur-[180px] opacity-[0.05]"
          style={{
            width: '500px',
            height: '500px',
            background: '#CCFF00',
            top: '50%',
            right: '20%',
            animation: 'blob-float-3 30s ease-in-out infinite alternate',
          }}
        />
      </div>
      <style jsx global>{`
        @keyframes blob-float-1 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(100px, -150px) scale(1.2);
          }
        }
        @keyframes blob-float-2 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(-120px, 100px) scale(1.15);
          }
        }
        @keyframes blob-float-3 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(80px, -80px) scale(1.1);
          }
        }
      `}</style>
    </>
  );
};
