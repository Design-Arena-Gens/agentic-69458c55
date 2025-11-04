'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        width: '100%',
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.8s ease-out'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#ff6b6b',
            marginBottom: '20px',
            fontWeight: '800',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            The Daily Struggle
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
            color: '#e0e0e0',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Every autoparts shop owner knows this feeling...
          </p>
        </div>

        {/* Main Visual Card */}
        <div style={{
          background: 'linear-gradient(145deg, #ffffff 0%, #f5f5f5 100%)',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          position: 'relative'
        }}>
          {/* Image Section */}
          <div style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #d4a574 0%, #c9986b 50%, #8b6f47 100%)',
            minHeight: '500px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            overflow: 'hidden'
          }}>
            {/* Scattered Papers Background */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.03) 10px, rgba(255,255,255,0.03) 20px)',
            }}></div>

            {/* Shop Counter Illustration */}
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '800px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '20px',
              padding: '20px'
            }}>
              {/* Papers scattered */}
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{
                  background: '#fff',
                  padding: '15px',
                  borderRadius: '4px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  transform: `rotate(${Math.random() * 30 - 15}deg)`,
                  position: 'relative',
                  opacity: 0.9
                }}>
                  <div style={{
                    height: '8px',
                    background: '#333',
                    marginBottom: '6px',
                    borderRadius: '2px',
                    opacity: 0.7
                  }}></div>
                  <div style={{
                    height: '6px',
                    background: '#666',
                    marginBottom: '4px',
                    borderRadius: '2px',
                    opacity: 0.5,
                    width: '80%'
                  }}></div>
                  <div style={{
                    height: '6px',
                    background: '#666',
                    borderRadius: '2px',
                    opacity: 0.5,
                    width: '60%'
                  }}></div>
                </div>
              ))}

              {/* Calculator */}
              <div style={{
                background: '#2c3e50',
                padding: '15px',
                borderRadius: '8px',
                boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
                transform: 'rotate(-8deg)',
                gridColumn: 'span 1'
              }}>
                <div style={{
                  background: '#34495e',
                  padding: '8px',
                  borderRadius: '4px',
                  marginBottom: '8px',
                  textAlign: 'right',
                  color: '#0f0',
                  fontSize: '12px',
                  fontFamily: 'monospace'
                }}>88888</div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '3px'
                }}>
                  {[...Array(16)].map((_, i) => (
                    <div key={i} style={{
                      background: '#7f8c8d',
                      aspectRatio: '1',
                      borderRadius: '2px'
                    }}></div>
                  ))}
                </div>
              </div>

              {/* Ledger */}
              <div style={{
                background: '#8b4513',
                padding: '15px',
                borderRadius: '4px',
                boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
                transform: 'rotate(5deg)',
                gridColumn: 'span 2',
                border: '3px solid #654321'
              }}>
                <div style={{
                  background: '#f4e8d8',
                  height: '100%',
                  borderRadius: '2px',
                  padding: '10px',
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    left: '40px',
                    top: 0,
                    bottom: 0,
                    width: '2px',
                    background: '#e74c3c'
                  }}></div>
                  {[...Array(8)].map((_, i) => (
                    <div key={i} style={{
                      height: '2px',
                      background: '#ccc',
                      marginBottom: '8px'
                    }}></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stressed Owner Icon */}
            <div style={{
              position: 'absolute',
              bottom: '30px',
              right: '40px',
              fontSize: '80px',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
              animation: mounted ? 'shake 2s ease-in-out infinite' : 'none'
            }}>
              🤦‍♂️
            </div>
          </div>

          {/* Quote Section */}
          <div style={{
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
            padding: 'clamp(30px, 5vw, 60px)',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '30px',
              fontSize: 'clamp(60px, 10vw, 100px)',
              color: 'rgba(255,255,255,0.2)',
              fontFamily: 'Georgia, serif',
              lineHeight: 1
            }}>"</div>

            <p style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              color: '#fff',
              textAlign: 'center',
              fontWeight: '700',
              margin: '0',
              position: 'relative',
              zIndex: 1,
              lineHeight: '1.4',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}>
              Every evening… the same question —<br />
              <span style={{
                fontSize: 'clamp(1.8rem, 5vw, 3rem)',
                display: 'inline-block',
                marginTop: '15px'
              }}>
                'Aaj ka hisaab kidhar gaya?' 😩
              </span>
            </p>

            <div style={{
              position: 'absolute',
              bottom: '20px',
              right: '30px',
              fontSize: 'clamp(60px, 10vw, 100px)',
              color: 'rgba(255,255,255,0.2)',
              fontFamily: 'Georgia, serif',
              lineHeight: 1,
              transform: 'rotate(180deg)'
            }}>"</div>
          </div>
        </div>

        {/* Emotion Tag */}
        <div style={{
          textAlign: 'center',
          marginTop: '40px'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '15px',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            padding: '15px 30px',
            borderRadius: '50px',
            border: '2px solid rgba(255,255,255,0.2)'
          }}>
            <span style={{
              fontSize: '32px'
            }}>😤</span>
            <div style={{
              color: '#fff',
              fontSize: 'clamp(1rem, 2vw, 1.3rem)',
              fontWeight: '600'
            }}>
              Frustration. Relatable pain.<br />
              <span style={{
                fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)',
                opacity: 0.9
              }}>
                Every small business owner feels this.
              </span>
            </div>
          </div>
        </div>

        <style jsx global>{`
          @keyframes shake {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-5deg); }
            75% { transform: rotate(5deg); }
          }
        `}</style>
      </div>
    </main>
  );
}
