import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const SimulationOverlay = ({ active, zones, onComplete, impactStats }) => {
  const containerRef = useRef();

  useEffect(() => {
    if (active && zones && impactStats) {
      const tl = gsap.timeline({ onComplete });
      const isIntercepted = impactStats.defenseStatus.includes('INTERCEPTED');

      // Reset components
      gsap.set('.missile', { y: -500, opacity: 0, x: 0 });
      gsap.set('.shockwave', { scale: 0, opacity: 0 });
      gsap.set('.impact-flash', { opacity: 0 });

      // 1. Reentry Phase
      tl.to('.missile', {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.in'
      });

      if (isIntercepted) {
        // Interception Sequence
        tl.to('.missile', {
          opacity: 0,
          duration: 0.1,
          scale: 2,
          filter: 'hue-rotate(180deg) brightness(2)'
        }, "-=0.2");

        tl.to('.impact-flash', {
          backgroundColor: '#00ff41', // Green flash for intercept
          opacity: 0.3,
          duration: 0.2,
          repeat: 2,
          yoyo: true
        });

        tl.addLabel("complete");
      } else {
        // Successful Strike Sequence
        tl.to('.missile', { opacity: 0, duration: 0.05 });

        tl.to('.impact-flash', {
          backgroundColor: '#ffffff',
          opacity: 0.8,
          duration: 0.1,
          repeat: 3,
          yoyo: true
        });

        tl.to('.shockwave-fireball', {
          scale: zones.fireball * 10,
          opacity: 0.6,
          duration: 0.5,
          ease: 'power2.out'
        });

        tl.to('.shockwave-heavy', {
          scale: zones.heavyBlast * 10,
          opacity: 0.4,
          duration: 1,
          ease: 'power1.out'
        }, "-=0.3");

        tl.to('.shockwave-thermal', {
          scale: zones.thermal * 10,
          opacity: 0.2,
          duration: 1.5,
          ease: 'sine.out'
        }, "-=0.8");
      }
    }
  }, [active, zones, impactStats]);

  if (!active) return null;

  return (
    <div ref={containerRef} className="simulation-overlay">
      <div className="impact-flash"></div>

      <div className="strike-container">
        <div className="missile font-mono">
          <div className="warhead">▼</div>
          <div className="trail"></div>
        </div>
      </div>

      <div className="impact-point">
        <div className="shockwave shockwave-fireball"></div>
        <div className="shockwave shockwave-heavy"></div>
        <div className="shockwave shockwave-thermal"></div>
      </div>

      <style>{`
        .simulation-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .strike-container {
            position: absolute;
            top: 20%;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .missile {
            display: flex;
            flex-direction: column;
            align-items: center;
            color: #fff;
        }

        .warhead {
            font-size: 2rem;
            text-shadow: 0 0 10px #fff;
        }

        .trail {
            width: 2px;
            height: 100px;
            background: linear-gradient(to top, transparent, #fff);
            opacity: 0.6;
        }

        .impact-flash {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #fff;
          opacity: 0;
        }

        .impact-point {
            position: relative;
            width: 2px;
            height: 2px;
        }

        .shockwave {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          border: 2px solid var(--neon-green);
          background: rgba(0, 255, 65, 0.1);
          width: 100px;
          height: 100px;
          margin-top: -50px;
          margin-left: -50px;
        }

        .shockwave-fireball {
          background: rgba(255, 255, 255, 0.4);
          border-color: #fff;
          box-shadow: 0 0 50px #fff;
        }

        .shockwave-heavy {
          border-color: var(--neon-green);
        }

        .shockwave-thermal {
          border-color: #ff3131;
          background: rgba(255, 49, 49, 0.05);
        }
      `}</style>
    </div>
  );
};

export default SimulationOverlay;
