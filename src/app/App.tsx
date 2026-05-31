import { useState, useEffect, useRef } from 'react';
import { Heart, Star, Sparkles, Trophy, GraduationCap, Briefcase, Award, Users, X } from 'lucide-react';

type Position = { x: number; y: number };
type Zone = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  icon: string;
  label: string;
};

export default function App() {
  const [playerPos, setPlayerPos] = useState<Position>({ x: 400, y: 500 });
  const [direction, setDirection] = useState<'down' | 'up' | 'left' | 'right'>('down');
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const keysPressed = useRef<Set<string>>(new Set());

  const zones: Zone[] = [
    { id: 'about', x: 355, y: 80, width: 90, height: 90, color: 'bg-purple-400', icon: '🦄', label: 'About Me' },
    { id: 'experience', x: 80, y: 230, width: 100, height: 100, color: 'bg-pink-400', icon: '🐰', label: 'Experience' },
    { id: 'skills', x: 620, y: 230, width: 100, height: 100, color: 'bg-blue-400', icon: '🐱', label: 'Skills' },
    { id: 'education', x: 80, y: 460, width: 90, height: 90, color: 'bg-green-400', icon: '🐸', label: 'Education' },
    { id: 'certs', x: 355, y: 460, width: 90, height: 90, color: 'bg-rose-400', icon: '🦊', label: 'Certifications' },
    { id: 'memberships', x: 620, y: 460, width: 90, height: 90, color: 'bg-indigo-400', icon: '🐼', label: 'Memberships' },
    { id: 'contact', x: 355, y: 280, width: 90, height: 90, color: 'bg-yellow-400', icon: '🐥', label: 'Contact' },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }
      keysPressed.current.add(e.key.toLowerCase());
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const gameLoop = setInterval(() => {
      setPlayerPos(prev => {
        let newX = prev.x;
        let newY = prev.y;
        const speed = 3;

        if (keysPressed.current.has('arrowup') || keysPressed.current.has('w')) {
          newY -= speed;
          setDirection('up');
        }
        if (keysPressed.current.has('arrowdown') || keysPressed.current.has('s')) {
          newY += speed;
          setDirection('down');
        }
        if (keysPressed.current.has('arrowleft') || keysPressed.current.has('a')) {
          newX -= speed;
          setDirection('left');
        }
        if (keysPressed.current.has('arrowright') || keysPressed.current.has('d')) {
          newX += speed;
          setDirection('right');
        }

        // Boundaries
        newX = Math.max(20, Math.min(780, newX));
        newY = Math.max(20, Math.min(630, newY));

        return { x: newX, y: newY };
      });

      // Check for zone proximity
      const playerSize = 32;
      let nearZone: string | null = null;

      for (const zone of zones) {
        const inZone =
          playerPos.x + playerSize > zone.x &&
          playerPos.x < zone.x + zone.width &&
          playerPos.y + playerSize > zone.y &&
          playerPos.y < zone.y + zone.height;

        if (inZone) {
          nearZone = zone.id;
          break;
        }
      }

      setActiveZone(nearZone);

      // Space to interact
      if (keysPressed.current.has(' ') && nearZone) {
        setShowModal(true);
        keysPressed.current.delete(' ');
      }
    }, 16);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearInterval(gameLoop);
    };
  }, [playerPos]);

  const getModalContent = () => {
    switch (activeZone) {
      case 'about':
        return (
          <div>
            <h2 className="text-2xl font-bold text-purple-700 mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              About Me
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Currently serving as IT Operations Lead while a undergraduate studies with hands-on experience in infrastructure operations, security fundamentals, compliance, and technology consulting. Actively engaged in research and public speaking to share practical insights and best practices.
            </p>
          </div>
        );
      case 'experience':
        return (
          <div>
            <h2 className="text-2xl font-bold text-pink-700 mb-4 flex items-center gap-2">
              <Briefcase className="w-6 h-6" />
              Experience
            </h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-bold text-pink-800">IT Operations Lead</h3>
                <p className="text-sm text-pink-600 italic mb-2">Arterion Group Inc. • July 2025 - Present</p>
                <ul className="space-y-1 text-sm">
                  <li>♥ Led IT operations and workforce planning, screening 23 candidates</li>
                  <li>♥ Directed cloud and infrastructure strategy with Azure/AWS</li>
                  <li>♥ Implemented DevOps operating models and CI/CD pipelines</li>
                  <li>♥ Led cybersecurity and compliance initiatives</li>
                  <li>♥ Established enterprise IT tooling workflows</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-bold text-pink-800">Consultant Intern</h3>
                <p className="text-sm text-pink-600 italic mb-2">TechMatch Asia Inc. • Sep. 2025 - Oct. 2025</p>
                <ul className="space-y-1 text-sm">
                  <li>♥ Contributed to DOST-backed government tech framework</li>
                  <li>♥ Completed consulting work with Kadakareer</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg">
                <h3 className="font-bold text-pink-800">Business Analyst / QA Intern</h3>
                <p className="text-sm text-pink-600 italic mb-2">SOFI AI Tech Solutions • April 2026 - Present</p>
              </div>
            </div>
          </div>
        );
      case 'skills':
        return (
          <div>
            <h2 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              Core Skills & Highlights
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-bold text-blue-600 mb-2">Core Skills</h3>
                <ul className="space-y-1 text-sm">
                  {['IT Governance', 'Systems Administration', 'Operations Management', 'Business Continuity', 'Stakeholder Communication', 'Security & Compliance'].map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Heart className="w-3 h-3 fill-pink-400" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-blue-600 mb-2">Impact Highlights</h3>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-start gap-2">
                    <Star className="w-3 h-3 fill-yellow-400 flex-shrink-0 mt-1" />
                    <span>Speaker on gender sensitivity (AWS UP Baguio)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-3 h-3 fill-yellow-400 flex-shrink-0 mt-1" />
                    <span>Speaker on low-cost media boxes (SFD Manila)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-3 h-3 fill-yellow-400 flex-shrink-0 mt-1" />
                    <span>Research on IT curriculum gaps using NLP (UST)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'education':
        return (
          <div>
            <h2 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
              <GraduationCap className="w-6 h-6" />
              Education
            </h2>
            <div className="space-y-3">
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="font-bold text-green-800">BS Information Technology</p>
                <p className="text-sm text-green-600">STI College SJDM</p>
                <p className="text-sm text-green-600">2025 - Present</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="font-bold text-green-800">BS Information Technology (Undergraduate Coursework)</p>
                <p className="text-sm text-green-600">First City Providential College</p>
                <p className="text-sm text-green-600">2021-2025</p>
              </div>
            </div>
          </div>
        );
      case 'certs':
        return (
          <div>
            <h2 className="text-2xl font-bold text-rose-700 mb-4 flex items-center gap-2">
              <Award className="w-6 h-6" />
              Certifications
            </h2>
            <div className="space-y-3">
              <div className="bg-rose-50 p-3 rounded-lg">
                <p className="font-bold text-rose-800">TOGAF 10 Foundation</p>
                <p className="text-sm text-rose-600">EDUCBA • Sep. 2025</p>
              </div>
              <div className="bg-rose-50 p-3 rounded-lg">
                <p className="font-bold text-rose-800">Security, Compliance and Identity Fundamentals</p>
                <p className="text-sm text-rose-600">Microsoft • Jan. 2025</p>
              </div>
              <div className="bg-rose-50 p-3 rounded-lg">
                <p className="font-bold text-rose-800">Certified in Cybersecurity</p>
                <p className="text-sm text-rose-600">ISC2 • August 2024</p>
              </div>
            </div>
          </div>
        );
      case 'memberships':
        return (
          <div>
            <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center gap-2">
              <Users className="w-6 h-6" />
              Memberships
            </h2>
            <div className="space-y-3">
              <div className="bg-indigo-50 p-3 rounded-lg">
                <p className="font-bold text-indigo-800">Program Manager for Operations Team</p>
                <p className="text-sm text-indigo-600">AWS User Group BuildHers+ Philippines</p>
                <p className="text-sm text-indigo-600">Feb. 2025 - Feb 2026</p>
              </div>
              <div className="bg-indigo-50 p-3 rounded-lg">
                <p className="font-bold text-indigo-800">Cloud Computing Mentor</p>
                <p className="text-sm text-indigo-600">AWS Learning Club Legarda</p>
                <p className="text-sm text-indigo-600">Jan. 2026 - Present</p>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div>
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">📧 Contact Info</h2>
            <div className="space-y-3">
              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="font-bold text-yellow-800">Email</p>
                <p className="text-sm text-yellow-600">vinceaustria54@gmail.com</p>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="font-bold text-yellow-800">Phone</p>
                <p className="text-sm text-yellow-600">+63 9566-243-500</p>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="font-bold text-yellow-800">Website</p>
                <p className="text-sm text-yellow-600">www.elsaversailles.github.io</p>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="font-bold text-yellow-800">LinkedIn</p>
                <p className="text-sm text-yellow-600">linkedin.com/in/vince-austria</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 flex items-center justify-center p-4">
      <div className="relative w-full max-w-7xl">
        {/* Title outside map */}
        <div className="mb-6 text-center">
          <div className="inline-block bg-gradient-to-r from-pink-400 to-purple-400 px-10 py-4 rounded-2xl border-4 border-pink-500 shadow-xl">
            <h1 className="text-4xl font-bold text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
              ✨ About Me (Vince) ✨
            </h1>
          </div>
        </div>

        {/* Game Container */}
        <div className="relative w-full aspect-[4/3] max-h-[85vh] rounded-3xl shadow-2xl border-8 border-pink-300 overflow-hidden mx-auto">

          {/* Base grass layer with tile pattern */}
          <div className="absolute inset-0" style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent 0px, transparent 31px, rgba(107, 169, 107, 0.1) 31px, rgba(107, 169, 107, 0.1) 32px),
              repeating-linear-gradient(90deg, transparent 0px, transparent 31px, rgba(107, 169, 107, 0.1) 31px, rgba(107, 169, 107, 0.1) 32px)
            `,
            backgroundColor: '#7cb97c'
          }}></div>

          {/* Dirt path - horizontal */}
          <div className="absolute left-0 top-[340px] w-full h-20" style={{
            background: 'linear-gradient(180deg, #c9a57b 0%, #d4b896 50%, #c9a57b 100%)',
            backgroundImage: `
              repeating-linear-gradient(90deg, transparent 0px, transparent 28px, rgba(0,0,0,0.08) 28px, rgba(0,0,0,0.08) 32px),
              radial-gradient(circle at 20% 30%, rgba(139, 90, 43, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 60% 70%, rgba(139, 90, 43, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 85% 40%, rgba(139, 90, 43, 0.3) 2px, transparent 2px),
              linear-gradient(180deg, #c9a57b 0%, #d4b896 50%, #c9a57b 100%)
            `,
            boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.15), inset 0 -4px 8px rgba(0,0,0,0.15)'
          }}></div>

          {/* Dirt path - vertical */}
          <div className="absolute left-[380px] top-0 w-20 h-full" style={{
            background: 'linear-gradient(90deg, #c9a57b 0%, #d4b896 50%, #c9a57b 100%)',
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent 0px, transparent 28px, rgba(0,0,0,0.08) 28px, rgba(0,0,0,0.08) 32px),
              radial-gradient(circle at 30% 15%, rgba(139, 90, 43, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 70% 45%, rgba(139, 90, 43, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 40% 80%, rgba(139, 90, 43, 0.3) 2px, transparent 2px),
              linear-gradient(90deg, #c9a57b 0%, #d4b896 50%, #c9a57b 100%)
            `,
            boxShadow: 'inset 4px 0 8px rgba(0,0,0,0.15), inset -4px 0 8px rgba(0,0,0,0.15)'
          }}></div>

          {/* Grass patches with varying shades */}
          <div className="absolute inset-0">
            {/* Darker grass patches */}
            {[
              { x: 50, y: 80, w: 80, h: 60 },
              { x: 600, y: 120, w: 100, h: 80 },
              { x: 120, y: 480, w: 90, h: 70 },
              { x: 550, y: 500, w: 110, h: 90 },
              { x: 200, y: 150, w: 70, h: 70 },
              { x: 450, y: 80, w: 60, h: 50 },
            ].map((patch, i) => (
              <div
                key={`dark-grass-${i}`}
                className="absolute rounded-full opacity-40"
                style={{
                  left: `${patch.x}px`,
                  top: `${patch.y}px`,
                  width: `${patch.w}px`,
                  height: `${patch.h}px`,
                  background: 'radial-gradient(ellipse, rgba(76, 139, 76, 0.6), transparent 70%)',
                }}
              ></div>
            ))}

            {/* Lighter grass patches */}
            {[
              { x: 150, y: 100, w: 60, h: 50 },
              { x: 650, y: 180, w: 70, h: 60 },
              { x: 80, y: 520, w: 65, h: 55 },
              { x: 600, y: 470, w: 75, h: 65 },
              { x: 280, y: 180, w: 55, h: 55 },
            ].map((patch, i) => (
              <div
                key={`light-grass-${i}`}
                className="absolute rounded-full opacity-40"
                style={{
                  left: `${patch.x}px`,
                  top: `${patch.y}px`,
                  width: `${patch.w}px`,
                  height: `${patch.h}px`,
                  background: 'radial-gradient(ellipse, rgba(144, 238, 144, 0.6), transparent 70%)',
                }}
              ></div>
            ))}
          </div>

          {/* Grass tufts */}
          <div className="absolute top-95 left-75 text-lg">🌿</div>
          <div className="absolute top-120 left-160 text-lg">🌿</div>
          <div className="absolute top-180 left-240 text-lg">🌿</div>
          <div className="absolute top-95 right-90 text-lg">🌿</div>
          <div className="absolute top-160 right-120 text-lg">🌿</div>
          <div className="absolute bottom-110 left-85 text-lg">🌿</div>
          <div className="absolute bottom-140 left-180 text-lg">🌿</div>
          <div className="absolute bottom-95 right-95 text-lg">🌿</div>
          <div className="absolute bottom-135 right-150 text-lg">🌿</div>

          {/* Decorative Flowers - More scattered throughout */}
          <div className="absolute top-105 left-45 text-xl animate-pulse drop-shadow-lg">🌸</div>
          <div className="absolute top-135 left-190 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.5s' }}>🌺</div>
          <div className="absolute top-170 right-75 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1s' }}>🌼</div>
          <div className="absolute top-145 right-145 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.5s' }}>🌷</div>
          <div className="absolute bottom-125 left-120 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '2s' }}>🌻</div>
          <div className="absolute bottom-105 left-220 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.7s' }}>🌸</div>
          <div className="absolute bottom-115 right-110 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.3s' }}>💐</div>

          {/* Additional flowers */}
          <div className="absolute top-190 left-280 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.3s' }}>🌹</div>
          <div className="absolute top-210 right-250 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.9s' }}>🌸</div>
          <div className="absolute top-260 left-520 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.2s' }}>🌺</div>
          <div className="absolute top-420 left-240 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.7s' }}>🌼</div>
          <div className="absolute top-440 right-200 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.4s' }}>🌷</div>
          <div className="absolute bottom-210 left-480 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.1s' }}>🌻</div>
          <div className="absolute bottom-180 right-260 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.6s' }}>💐</div>
          <div className="absolute bottom-240 left-160 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.8s' }}>🌸</div>
          <div className="absolute bottom-270 right-450 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.4s' }}>🌺</div>
          <div className="absolute top-380 right-320 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.6s' }}>🌹</div>
          <div className="absolute top-500 left-300 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '2.1s' }}>🌼</div>
          <div className="absolute top-540 right-180 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.8s' }}>🌷</div>
          <div className="absolute bottom-340 left-550 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '0.2s' }}>💐</div>
          <div className="absolute bottom-380 right-520 text-xl animate-pulse drop-shadow-lg" style={{ animationDelay: '1.9s' }}>🌻</div>

          {/* Trees and bushes */}
          <div className="absolute top-60 left-30 text-5xl drop-shadow-lg filter contrast-110">🌳</div>
          <div className="absolute top-70 right-40 text-5xl drop-shadow-lg filter contrast-110">🌸</div>
          <div className="absolute bottom-80 left-25 text-4xl drop-shadow-lg">🌲</div>
          <div className="absolute bottom-75 right-30 text-4xl drop-shadow-lg">🌳</div>
          <div className="absolute top-150 left-270 text-3xl drop-shadow-lg">🪴</div>
          <div className="absolute bottom-160 right-680 text-3xl drop-shadow-lg">🌺</div>

          {/* Rocks and decorations */}
          <div className="absolute top-250 left-150 w-6 h-5 bg-gray-400 rounded-full border-2 border-gray-500" style={{ boxShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}></div>
          <div className="absolute top-430 right-200 w-8 h-6 bg-gray-500 rounded-full border-2 border-gray-600" style={{ boxShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}></div>
          <div className="absolute bottom-230 left-500 w-5 h-4 bg-gray-400 rounded-full border-2 border-gray-500" style={{ boxShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}></div>

          {/* Zones/Cute Animals */}
          {zones.map(zone => (
            <div key={zone.id} className="absolute" style={{
              left: `${zone.x}px`,
              top: `${zone.y}px`,
              width: `${zone.width}px`,
              height: `${zone.height}px`,
            }}>
              {/* Animal shadow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-3 bg-black/30 rounded-full blur-sm"></div>

              {/* Animal body */}
              <div
                className={`absolute inset-0 transition-all duration-300 ${
                  activeZone === zone.id ? 'scale-110 animate-bounce' : ''
                }`}
              >
                {/* Main animal character */}
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  {/* Animal emoji - large and centered */}
                  <div
                    className={`text-7xl drop-shadow-2xl transition-transform ${
                      activeZone === zone.id ? 'scale-110' : ''
                    }`}
                    style={{
                      filter: activeZone === zone.id
                        ? 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 25px rgba(255, 192, 203, 0.8))'
                        : 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                    }}
                  >
                    {zone.icon}
                  </div>

                  {/* Sparkles when active */}
                  {activeZone === zone.id && (
                    <>
                      <div className="absolute -top-2 -left-2 text-xl animate-pulse">✨</div>
                      <div className="absolute -top-2 -right-2 text-xl animate-pulse" style={{ animationDelay: '0.3s' }}>✨</div>
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xl animate-pulse" style={{ animationDelay: '0.6s' }}>💫</div>
                    </>
                  )}
                </div>
              </div>

              {/* Label sign with heart decorations */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <div className="relative bg-gradient-to-b from-pink-200 to-pink-300 px-3 py-1 rounded-full border-3 border-pink-400 shadow-lg">
                  <div className="text-pink-800 font-bold text-xs text-center">{zone.label}</div>
                  {/* Heart decorations on sign */}
                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 text-xs">💕</div>
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-xs">💕</div>
                </div>
              </div>
            </div>
          ))}

          {/* Player Character */}
          <div
            className="absolute transition-all duration-75"
            style={{
              left: `${playerPos.x}px`,
              top: `${playerPos.y}px`,
              width: '32px',
              height: '32px',
            }}
          >
            <div className="relative w-8 h-8 bg-pink-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
              <div className="text-xs">
                {direction === 'up' && '⬆️'}
                {direction === 'down' && '⬇️'}
                {direction === 'left' && '⬅️'}
                {direction === 'right' && '➡️'}
              </div>
            </div>
            {/* Shadow */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-black/20 rounded-full blur-sm"></div>
          </div>

          {/* Interaction Prompt */}
          {activeZone && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 px-6 py-3 rounded-full border-4 border-yellow-400 shadow-lg animate-bounce">
              <p className="text-sm font-bold text-yellow-700">Press SPACE to interact! ⭐</p>
            </div>
          )}

          {/* Controls Help */}
          <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 rounded-lg border-2 border-pink-300 text-xs">
            <p className="font-bold text-pink-600">Controls:</p>
            <p className="text-gray-700">WASD or Arrow Keys to move</p>
            <p className="text-gray-700">SPACE to interact</p>
          </div>
        </div>

        {/* Modal */}
        {showModal && activeZone && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl border-8 border-pink-300 p-8 max-w-2xl max-h-[80vh] overflow-y-auto relative shadow-2xl">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-pink-400 hover:bg-pink-500 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              {getModalContent()}
              <div className="mt-6 text-center">
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-3 rounded-full font-bold hover:from-pink-500 hover:to-purple-500 transition-all shadow-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}