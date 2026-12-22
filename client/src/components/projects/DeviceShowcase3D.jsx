import React, { useState, useEffect, useRef, Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { 
  Laptop, 
  Smartphone, 
  RotateCcw, 
  Play, 
  Pause, 
  Sparkles, 
  Move3d, 
  ZoomIn, 
  Layers, 
  MonitorSmartphone,
  Eye
} from 'lucide-react';

/* ─── DESKTOP SCREEN TEXTURE LOADER (16:10 / 16:9 RATIO) ────────── */
const useLaptopTexture = (url) => {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    if (!url) return;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(
      url,
      (loadedTex) => {
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.generateMipmaps = true;
        loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        loadedTex.anisotropy = 16;
        loadedTex.wrapS = THREE.ClampToEdgeWrapping;
        loadedTex.wrapT = THREE.ClampToEdgeWrapping;
        setTexture(loadedTex);
      },
      undefined,
      (err) => console.warn('Laptop texture load warning:', err)
    );

    return () => {
      if (texture) texture.dispose();
    };
  }, [url]);

  return texture;
};

/* ─── SMART PHONE TEXTURE (AUTO OBJECT-FIT: COVER, ZERO DISTORTION) ── */
const usePhoneTexture = (url) => {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    if (!url) return;
    let isMounted = true;

    // High-res offscreen canvas (1080 x 2340, native 19.5:9 portrait ratio)
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 2340;
    const ctx = canvas.getContext('2d');

    const renderPhoneCanvas = (img) => {
      // 1. Deep OLED Background
      ctx.fillStyle = '#06070c';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (img) {
        // Smart crop: scale height to fill phone canvas and center horizontally
        // This ensures landscape web screenshots NEVER get squashed or stretched!
        const imgAspect = img.width / img.height;
        const targetAspect = canvas.width / canvas.height;

        let drawW, drawH, drawX, drawY;
        if (imgAspect > targetAspect) {
          drawH = canvas.height;
          drawW = img.width * (canvas.height / img.height);
          // Center focus with slight left bias for navigation/main UI
          drawX = (canvas.width - drawW) * 0.35;
          drawY = 0;
        } else {
          drawW = canvas.width;
          drawH = img.height * (canvas.width / img.width);
          drawX = 0;
          drawY = (canvas.height - drawH) / 2;
        }

        try {
          ctx.drawImage(img, drawX, drawY, drawW, drawH);
        } catch {
          // Fallback if drawImage fails
        }
      }

      // 2. Top Status Bar Gradient Overlay
      const topGrad = ctx.createLinearGradient(0, 0, 0, 200);
      topGrad.addColorStop(0, 'rgba(0,0,0,0.85)');
      topGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, canvas.width, 200);

      // 3. Bottom Mobile Safari Bar Gradient
      const botGrad = ctx.createLinearGradient(0, canvas.height - 260, 0, canvas.height);
      botGrad.addColorStop(0, 'rgba(0,0,0,0)');
      botGrad.addColorStop(0.35, 'rgba(6,7,12,0.88)');
      botGrad.addColorStop(1, 'rgba(4,5,8,0.98)');
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, canvas.height - 260, canvas.width, 260);

      // 4. Floating Mobile Safari Search Pill at Bottom
      ctx.save();
      ctx.fillStyle = 'rgba(22, 24, 34, 0.94)';
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(110, canvas.height - 180, canvas.width - 220, 95, 48);
      } else {
        ctx.rect(110, canvas.height - 180, canvas.width - 220, 95);
      }
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Safari URL & Lock Text
      ctx.fillStyle = '#00d4ff';
      ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🔒 steppingstones.agency/mobile', canvas.width / 2, canvas.height - 132);
      ctx.restore();

      const canvTex = new THREE.CanvasTexture(canvas);
      canvTex.colorSpace = THREE.SRGBColorSpace;
      canvTex.anisotropy = 16;
      canvTex.generateMipmaps = true;
      canvTex.minFilter = THREE.LinearMipmapLinearFilter;
      canvTex.magFilter = THREE.LinearFilter;
      canvTex.needsUpdate = true;
      if (isMounted) setTexture(canvTex);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => renderPhoneCanvas(img);
    img.onerror = () => {
      // TextureLoader fallback with UV repeat cropping
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      loader.load(
        url,
        (loadedTex) => {
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.anisotropy = 16;
          // Crop center 40% horizontally so it doesn't squish
          loadedTex.repeat.set(0.4, 1);
          loadedTex.offset.set(0.15, 0);
          if (isMounted) setTexture(loadedTex);
        },
        undefined,
        () => renderPhoneCanvas(null)
      );
    };
    img.src = url;

    return () => {
      isMounted = false;
      if (texture) texture.dispose();
    };
  }, [url]);

  return texture;
};

/* ─── MACBOOK PRO 16" (M3 MAX SPACE BLACK EDITION) ─────────────── */
const MacBookProModel = ({ texture, projectTitle, projectUrl, position = [0, -0.3, 0], scale = 1, rotation = [0, 0, 0] }) => {
  const chassisMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#15161b',
    metalness: 0.88,
    roughness: 0.24,
  }), []);

  const edgeTrimMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2a2c38',
    metalness: 0.95,
    roughness: 0.15,
  }), []);

  const keyboardWellMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#0b0c10',
    metalness: 0.3,
    roughness: 0.7,
  }), []);

  const keyMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#111218',
    metalness: 0.4,
    roughness: 0.45,
  }), []);

  const trackpadMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1a1b24',
    metalness: 0.45,
    roughness: 0.28,
  }), []);

  const bezelMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#060608',
    metalness: 0.1,
    roughness: 0.08,
  }), []);

  return (
    <group position={position} scale={scale} rotation={rotation}>
      {/* ════════ LOWER BASE CHASSIS ════════ */}
      <group position={[0, -0.85, 0.45]}>
        <RoundedBox args={[4.4, 0.14, 2.9]} radius={0.06} smoothness={4}>
          <primitive object={chassisMaterial} attach="material" />
        </RoundedBox>

        <mesh position={[0, -0.01, 0]}>
          <boxGeometry args={[4.41, 0.04, 2.91]} />
          <primitive object={edgeTrimMaterial} attach="material" />
        </mesh>

        <mesh position={[0, 0.04, 1.45]}>
          <boxGeometry args={[0.8, 0.06, 0.04]} />
          <meshStandardMaterial color="#0b0c10" metalness={0.9} roughness={0.2} />
        </mesh>

        <mesh position={[0, 0.075, -0.22]}>
          <boxGeometry args={[3.85, 0.01, 1.55]} />
          <primitive object={keyboardWellMaterial} attach="material" />
        </mesh>

        {/* Keyboard Key Rows */}
        {[-0.8, -0.52, -0.24, 0.04, 0.32].map((zOffset, rowIdx) => (
          <group key={rowIdx} position={[0, 0.085, -0.22 + zOffset * 1.3]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[3.78, 0.015, 0.18]} />
              <primitive object={keyMaterial} attach="material" />
            </mesh>
            <mesh position={[0, -0.005, 0]}>
              <planeGeometry args={[3.76, 0.16]} />
              <meshBasicMaterial color="#00d4ff" transparent opacity={0.07} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 0.085, 0.36]}>
          <boxGeometry args={[1.6, 0.016, 0.2]} />
          <primitive object={keyMaterial} attach="material" />
        </mesh>

        {/* Speaker Grilles */}
        {[-1.98, 1.98].map((x) => (
          <group key={x} position={[x, 0.075, -0.22]}>
            <mesh>
              <boxGeometry args={[0.18, 0.005, 1.45]} />
              <meshStandardMaterial color="#07080a" roughness={0.9} />
            </mesh>
          </group>
        ))}

        {/* Force Touch Trackpad */}
        <mesh position={[0, 0.075, 0.88]}>
          <boxGeometry args={[1.65, 0.008, 0.95]} />
          <primitive object={trackpadMaterial} attach="material" />
        </mesh>

        {/* Side Ports */}
        <group position={[-2.21, 0.01, 0.2]}>
          <mesh position={[0, 0, -0.6]}><boxGeometry args={[0.02, 0.035, 0.1]} /><meshStandardMaterial color="#050505" /></mesh>
          <mesh position={[0, 0, -0.3]}><boxGeometry args={[0.02, 0.03, 0.07]} /><meshStandardMaterial color="#050505" /></mesh>
          <mesh position={[0, 0, -0.12]}><boxGeometry args={[0.02, 0.03, 0.07]} /><meshStandardMaterial color="#050505" /></mesh>
        </group>
        <group position={[2.21, 0.01, 0.2]}>
          <mesh position={[0, 0, -0.5]}><boxGeometry args={[0.02, 0.035, 0.12]} /><meshStandardMaterial color="#050505" /></mesh>
          <mesh position={[0, 0, -0.2]}><boxGeometry args={[0.02, 0.03, 0.07]} /><meshStandardMaterial color="#050505" /></mesh>
        </group>

        {/* Feet */}
        {[-1.9, 1.9].map((x) =>
          [-1.15, 1.15].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -0.075, z]}>
              <cylinderGeometry args={[0.09, 0.09, 0.025, 16]} />
              <meshBasicMaterial color="#020202" />
            </mesh>
          ))
        )}
      </group>

      {/* ════════ DISPLAY LID (TILTED ~110°) ════════ */}
      <group position={[0, -0.78, -0.98]} rotation={[-0.32, 0, 0]}>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 4.0, 24]} />
          <meshStandardMaterial color="#0d0e12" metalness={0.9} roughness={0.15} />
        </mesh>

        <RoundedBox position={[0, 1.42, 0]} args={[4.4, 2.85, 0.08]} radius={0.05} smoothness={4}>
          <primitive object={chassisMaterial} attach="material" />
        </RoundedBox>

        <mesh position={[0, 1.42, 0.002]}>
          <boxGeometry args={[4.41, 2.86, 0.03]} />
          <primitive object={edgeTrimMaterial} attach="material" />
        </mesh>

        {/* Mirror Chrome Emblem on Back */}
        <mesh position={[0, 1.45, -0.045]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[0.26, 32]} />
          <meshStandardMaterial color="#333644" metalness={0.98} roughness={0.05} />
        </mesh>

        {/* Bezel */}
        <mesh position={[0, 1.42, 0.043]} material={bezelMaterial}>
          <planeGeometry args={[4.34, 2.78]} />
        </mesh>

        {/* Camera Notch */}
        <mesh position={[0, 2.76, 0.046]}>
          <boxGeometry args={[0.34, 0.08, 0.01]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
        <mesh position={[0, 2.76, 0.052]}>
          <circleGeometry args={[0.015, 16]} />
          <meshBasicMaterial color="#021d28" />
        </mesh>
        <mesh position={[0.05, 2.76, 0.052]}>
          <circleGeometry args={[0.004, 16]} />
          <meshBasicMaterial color="#00ff88" />
        </mesh>

        {/* ── 3D MACOS SAFARI HEADER ── */}
        <group position={[0, 2.62, 0.048]}>
          <mesh>
            <planeGeometry args={[4.12, 0.18]} />
            <meshStandardMaterial color="#161822" roughness={0.3} metalness={0.2} />
          </mesh>
          <group position={[-1.9, 0, 0.002]}>
            <mesh position={[-0.14, 0, 0]}><circleGeometry args={[0.03, 16]} /><meshBasicMaterial color="#ff5f56" /></mesh>
            <mesh position={[0, 0, 0]}><circleGeometry args={[0.03, 16]} /><meshBasicMaterial color="#ffbd2e" /></mesh>
            <mesh position={[0.14, 0, 0]}><circleGeometry args={[0.03, 16]} /><meshBasicMaterial color="#27c93f" /></mesh>
          </group>
          <mesh position={[0, 0, 0.002]}>
            <planeGeometry args={[1.8, 0.1]} />
            <meshStandardMaterial color="#0b0d14" roughness={0.4} />
          </mesh>
          <mesh position={[-0.75, 0, 0.004]}>
            <circleGeometry args={[0.016, 16]} />
            <meshBasicMaterial color="#10b981" />
          </mesh>
        </group>

        {/* ── SCREEN DISPLAY (16:10) ── */}
        <mesh position={[0, 1.34, 0.048]}>
          <planeGeometry args={[4.12, 2.38]} />
          {texture ? (
            <meshStandardMaterial
              map={texture}
              roughness={0.12}
              metalness={0.02}
              emissive="#ffffff"
              emissiveMap={texture}
              emissiveIntensity={0.38}
            />
          ) : (
            <meshStandardMaterial color="#090b14" roughness={0.3} metalness={0.2} />
          )}
        </mesh>

        {/* Screen Glass Sheen */}
        <mesh position={[0, 1.38, 0.052]}>
          <planeGeometry args={[4.12, 2.58]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.04} roughness={0.02} metalness={0.98} />
        </mesh>
      </group>
    </group>
  );
};

/* ─── IPHONE 16 PRO (TITANIUM EDITION WITH UN-DISTORTED DISPLAY) ── */
const IPhoneProModel = ({ texture, position = [0, 0, 0], scale = 1, rotation = [0, 0, 0] }) => {
  const titaniumMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1e2028',
    metalness: 0.92,
    roughness: 0.18,
  }), []);

  const chamferMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#323644',
    metalness: 0.98,
    roughness: 0.1,
  }), []);

  const backGlassMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#13141c',
    roughness: 0.42,
    metalness: 0.35,
  }), []);

  const bezelMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#030305',
    roughness: 0.06,
    metalness: 0.05,
  }), []);

  return (
    <group position={position} scale={scale} rotation={rotation}>
      {/* ════════ MAIN TITANIUM BODY ════════ */}
      <RoundedBox args={[2.08, 4.22, 0.22]} radius={0.28} smoothness={5}>
        <primitive object={titaniumMaterial} attach="material" />
      </RoundedBox>

      {/* Chamfered Rim */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.09, 4.23, 0.06]} />
        <primitive object={chamferMaterial} attach="material" />
      </mesh>

      {/* ════════ FRONT SCREEN & BEZEL ════════ */}
      <mesh position={[0, 0, 0.111]} material={bezelMaterial}>
        <planeGeometry args={[2.02, 4.14]} />
      </mesh>

      {/* ── 3D OLED SCREEN (UN-DISTORTED PORTRAIT TEXTURE) ── */}
      <mesh position={[0, -0.06, 0.113]}>
        <planeGeometry args={[1.94, 3.86]} />
        {texture ? (
          <meshStandardMaterial
            map={texture}
            roughness={0.1}
            metalness={0.02}
            emissive="#ffffff"
            emissiveMap={texture}
            emissiveIntensity={0.42}
          />
        ) : (
          <meshStandardMaterial color="#070912" roughness={0.3} metalness={0.2} />
        )}
      </mesh>

      {/* ── DYNAMIC ISLAND & STATUS BAR ── */}
      <group position={[0, 1.84, 0.115]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.55, 0.15, 0.005]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
        <mesh position={[0, 0, -0.001]}>
          <boxGeometry args={[0.57, 0.17, 0.002]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} />
        </mesh>
        <mesh position={[0.18, 0, 0.003]}>
          <circleGeometry args={[0.024, 16]} />
          <meshBasicMaterial color="#071828" />
        </mesh>
        <mesh position={[-0.14, 0, 0.003]}>
          <circleGeometry args={[0.016, 16]} />
          <meshBasicMaterial color="#0d0e14" />
        </mesh>
        <mesh position={[-0.65, 0, 0.002]}>
          <planeGeometry args={[0.24, 0.045]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </mesh>
        <group position={[0.65, 0, 0.002]}>
          <mesh position={[0.06, 0, 0]}>
            <boxGeometry args={[0.14, 0.05, 0.001]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
          </mesh>
          <mesh position={[-0.08, 0, 0]}>
            <boxGeometry args={[0.08, 0.05, 0.001]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
          </mesh>
        </group>
      </group>

      {/* Home Indicator Bar */}
      <mesh position={[0, -1.92, 0.115]}>
        <boxGeometry args={[0.72, 0.024, 0.002]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
      </mesh>

      {/* Glass Sheen */}
      <mesh position={[0, 0, 0.116]}>
        <planeGeometry args={[1.94, 4.02]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.045} roughness={0.02} metalness={0.98} />
      </mesh>

      {/* ════════ BACKPLATE & TRIPLE PRO CAMERA SYSTEM ════════ */}
      <mesh position={[0, 0, -0.111]} rotation={[0, Math.PI, 0]} material={backGlassMaterial}>
        <planeGeometry args={[2.0, 4.14]} />
      </mesh>

      <mesh position={[0, 0, -0.113]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[0.2, 32]} />
        <meshStandardMaterial color="#35394a" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Raised Camera Plateau */}
      <group position={[-0.46, 1.45, -0.16]} rotation={[0, Math.PI, 0]}>
        <RoundedBox args={[0.96, 1.04, 0.1]} radius={0.14} smoothness={4}>
          <primitive object={titaniumMaterial} attach="material" />
        </RoundedBox>

        <mesh position={[0, 0, 0.052]}>
          <planeGeometry args={[0.9, 0.98]} />
          <meshStandardMaterial color="#101118" roughness={0.2} metalness={0.7} />
        </mesh>

        {/* 3 Large Pro Camera Lenses */}
        {[
          [-0.22, 0.24],
          [-0.22, -0.24],
          [0.22, 0],
        ].map(([lx, ly], idx) => (
          <group key={idx} position={[lx, ly, 0.06]}>
            <mesh>
              <cylinderGeometry args={[0.15, 0.15, 0.05, 24]} rotation={[Math.PI / 2, 0, 0]} />
              <meshStandardMaterial color="#383c4e" metalness={0.96} roughness={0.12} />
            </mesh>
            <mesh position={[0, 0, 0.026]}>
              <circleGeometry args={[0.12, 24]} />
              <meshStandardMaterial color="#020306" metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0, 0, 0.028]}>
              <circleGeometry args={[0.075, 24]} />
              <meshStandardMaterial color="#0c324a" metalness={0.75} roughness={0.08} />
            </mesh>
            <mesh position={[0.02, 0.02, 0.03]}>
              <circleGeometry args={[0.022, 16]} />
              <meshBasicMaterial color="#00ffcc" transparent opacity={0.6} />
            </mesh>
          </group>
        ))}

        <mesh position={[0.22, -0.28, 0.054]}><circleGeometry args={[0.045, 16]} /><meshBasicMaterial color="#050608" /></mesh>
        <group position={[0.22, 0.28, 0.054]}><circleGeometry args={[0.05, 16]} /><meshBasicMaterial color="#fff4d0" /></group>
        <mesh position={[-0.22, 0, 0.054]}><circleGeometry args={[0.015, 16]} /><meshBasicMaterial color="#000000" /></mesh>
      </group>

      {/* Buttons */}
      <mesh position={[-1.06, 1.25, 0]}><boxGeometry args={[0.05, 0.26, 0.08]} /><primitive object={titaniumMaterial} attach="material" /></mesh>
      <mesh position={[-1.06, 0.72, 0]}><boxGeometry args={[0.05, 0.42, 0.08]} /><primitive object={titaniumMaterial} attach="material" /></mesh>
      <mesh position={[-1.06, 0.18, 0]}><boxGeometry args={[0.05, 0.42, 0.08]} /><primitive object={titaniumMaterial} attach="material" /></mesh>
      <mesh position={[1.06, 0.85, 0]}><boxGeometry args={[0.05, 0.65, 0.08]} /><primitive object={titaniumMaterial} attach="material" /></mesh>
      <mesh position={[1.06, -0.4, 0]}><boxGeometry args={[0.035, 0.45, 0.06]} /><meshStandardMaterial color="#0f1015" metalness={0.7} roughness={0.3} /></mesh>

      {/* USB-C Port & Bottom Grille */}
      <group position={[0, -2.12, 0]}>
        <mesh><boxGeometry args={[0.28, 0.05, 0.08]} /><meshStandardMaterial color="#000000" /></mesh>
        {[-0.35, -0.48, -0.61].map((x) => (
          <mesh key={x} position={[x, 0, 0]}><circleGeometry args={[0.02, 12]} rotation={[Math.PI / 2, 0, 0]} /><meshBasicMaterial color="#000000" /></mesh>
        ))}
        {[0.35, 0.48, 0.61, 0.74, 0.87].map((x) => (
          <mesh key={x} position={[x, 0, 0]}><circleGeometry args={[0.02, 12]} rotation={[Math.PI / 2, 0, 0]} /><meshBasicMaterial color="#000000" /></mesh>
        ))}
      </group>
    </group>
  );
};

/* ─── 3D SCENE STAGE (DUAL, LAPTOP ONLY, OR MOBILE ONLY) ────────── */
const ShowcaseStage = ({ displayMode, activeImage, autoRotate, resetTrigger, cameraPreset, project }) => {
  const laptopTex = useLaptopTexture(activeImage);
  const phoneTex = usePhoneTexture(activeImage);
  const controlsRef = useRef();

  useEffect(() => {
    if (!controlsRef.current) return;
    controlsRef.current.reset();

    if (cameraPreset === 'front') {
      controlsRef.current.setAzimuthalAngle(0);
      controlsRef.current.setPolarAngle(Math.PI / 2);
    } else if (cameraPreset === 'back') {
      controlsRef.current.setAzimuthalAngle(Math.PI);
      controlsRef.current.setPolarAngle(Math.PI / 2);
    } else if (cameraPreset === 'phoneFocus') {
      controlsRef.current.setAzimuthalAngle(-0.25);
      controlsRef.current.setPolarAngle(Math.PI / 2.1);
    } else {
      // Default 3/4 Studio Perspective
      controlsRef.current.setAzimuthalAngle(-0.35);
      controlsRef.current.setPolarAngle(Math.PI / 2.3);
    }
  }, [cameraPreset, resetTrigger, displayMode]);

  return (
    <>
      {/* 5-Point Studio Lighting Setup */}
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 12, 8]} intensity={1.8} castShadow />
      <directionalLight position={[-6, 6, 4]} intensity={0.9} color="#e0e8ff" />
      <pointLight position={[-4.5, 2, -3]} intensity={1.5} color="#00d4ff" />
      <pointLight position={[4.5, -1.5, 3]} intensity={1.1} color="#10b981" />
      <pointLight position={[0, 5, 2]} intensity={0.9} color="#ffffff" />

      {/* Drei Smooth Natural Float */}
      <Float
        speed={autoRotate ? 2.0 : 1.2}
        rotationIntensity={autoRotate ? 0.35 : 0.12}
        floatIntensity={0.5}
        floatingRange={[-0.06, 0.06]}
      >
        {displayMode === 'dual' && (
          <group position={[0, 0, 0]}>
            {/* MacBook Pro Positioned Center-Left */}
            <MacBookProModel
              texture={laptopTex}
              projectTitle={project?.title}
              projectUrl={project?.liveUrl}
              position={[-1.35, -0.15, -0.35]}
              scale={0.86}
              rotation={[0.04, 0.22, 0]}
            />
            {/* iPhone 16 Pro Floating in Front on Right */}
            <IPhoneProModel
              texture={phoneTex}
              position={[2.05, 0.12, 0.65]}
              scale={0.92}
              rotation={[-0.05, -0.32, 0.06]}
            />
          </group>
        )}

        {displayMode === 'laptop' && (
          <MacBookProModel
            texture={laptopTex}
            projectTitle={project?.title}
            projectUrl={project?.liveUrl}
            position={[0, -0.3, 0]}
            scale={1}
          />
        )}

        {displayMode === 'mobile' && (
          <IPhoneProModel
            texture={phoneTex}
            position={[0, 0, 0]}
            scale={1}
          />
        )}
      </Float>

      {/* Dynamic Ground Contact Shadow */}
      <ContactShadows
        position={[0, -2.15, 0]}
        opacity={0.75}
        scale={displayMode === 'dual' ? 12.0 : displayMode === 'laptop' ? 9.5 : 6.5}
        blur={2.6}
        far={4.8}
        color="#000000"
      />

      {/* Interactive Orbit Controls */}
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={true}
        minDistance={displayMode === 'dual' ? 3.8 : displayMode === 'laptop' ? 3.0 : 2.5}
        maxDistance={displayMode === 'dual' ? 9.0 : displayMode === 'laptop' ? 8.0 : 6.5}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.7}
        dampingFactor={0.06}
        autoRotate={autoRotate}
        autoRotateSpeed={1.6}
        makeDefault
      />
    </>
  );
};

/* ─── MAIN EXPORTED COMPONENT ───────────────────────────────────── */
const DeviceShowcase3D = ({ project }) => {
  // Default to 'dual' so visitors instantly see BOTH MacBook and iPhone floating in 3D!
  const [displayMode, setDisplayMode] = useState('dual');
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [cameraPreset, setCameraPreset] = useState('default');

  const availableImages = useMemo(() => {
    const images = [];
    if (project?.image) images.push({ url: project.image, label: '01. System Hero' });
    if (Array.isArray(project?.gallery)) {
      project.gallery.forEach((url, i) => {
        if (!url.endsWith('.mp4') && !url.includes('/video/upload/')) {
          if (!images.some(img => img.url === url)) {
            images.push({ url, label: `0${i + 2}. View ${i + 1}` });
          }
        }
      });
    }
    return images.length > 0 ? images : [{ url: project?.image, label: 'Default' }];
  }, [project]);

  const [activeImage, setActiveImage] = useState(availableImages[0]?.url);

  useEffect(() => {
    if (availableImages.length > 0 && !availableImages.some(img => img.url === activeImage)) {
      setActiveImage(availableImages[0].url);
    }
  }, [availableImages, activeImage]);

  return (
    <div className="w-full relative my-8 sm:my-14">
      {/* Outer Studio Frame */}
      <div className="relative rounded-2xl sm:rounded-3xl border border-cyan-500/35 bg-[#06070d]/95 backdrop-blur-2xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(0,212,255,0.18)]">
        
        {/* Top Cyber Luminous Accent Line */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-30" />

        {/* ── TOOLBAR / CONTROLS HEADER ──────────────────────────── */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 relative z-20 bg-black/60">
          
          {/* Title & Live Status */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[0.65rem] sm:text-xs uppercase tracking-widest text-cyan-400 font-bold">
                Dual Spatial Hardware Studio
              </span>
              <span className="text-white/20">•</span>
              <span className="font-mono text-[0.65rem] text-slate-400 hidden sm:inline">
                Real-Time 3D WebGL
              </span>
            </div>
            <h3 className="text-white font-black text-lg sm:text-xl tracking-tight flex items-center gap-2">
              <Sparkles size={18} className="text-cyan-400" />
              Interactive 3D Hardware Showcase
            </h3>
          </div>

          {/* Action & Configuration Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* View Mode Selector: Dual vs Laptop vs Mobile */}
            <div className="flex items-center bg-black/80 p-1 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => { setDisplayMode('dual'); setCameraPreset('default'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                  displayMode === 'dual'
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="View MacBook Pro & iPhone 16 Pro Together"
              >
                <MonitorSmartphone size={14} />
                <span>Dual Showcase</span>
              </button>

              <button
                type="button"
                onClick={() => { setDisplayMode('laptop'); setCameraPreset('default'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                  displayMode === 'laptop'
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Isolate MacBook Pro"
              >
                <Laptop size={14} />
                <span>MacBook Pro</span>
              </button>

              <button
                type="button"
                onClick={() => { setDisplayMode('mobile'); setCameraPreset('default'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                  displayMode === 'mobile'
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-md shadow-cyan-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Isolate iPhone 16 Pro"
              >
                <Smartphone size={14} />
                <span>iPhone 16 Pro</span>
              </button>
            </div>

            {/* Quick Angle Presets */}
            <div className="hidden xl:flex items-center bg-black/60 p-1 rounded-xl border border-white/10 text-xs font-mono">
              <button
                type="button"
                onClick={() => setCameraPreset('default')}
                className={`px-2.5 py-1 rounded-lg transition-colors ${cameraPreset === 'default' ? 'text-cyan-400 bg-white/10' : 'text-slate-400 hover:text-white'}`}
              >
                3D Tilt
              </button>
              <button
                type="button"
                onClick={() => setCameraPreset('front')}
                className={`px-2.5 py-1 rounded-lg transition-colors ${cameraPreset === 'front' ? 'text-cyan-400 bg-white/10' : 'text-slate-400 hover:text-white'}`}
              >
                Front
              </button>
              <button
                type="button"
                onClick={() => setCameraPreset('back')}
                className={`px-2.5 py-1 rounded-lg transition-colors ${cameraPreset === 'back' ? 'text-cyan-400 bg-white/10' : 'text-slate-400 hover:text-white'}`}
              >
                Backplate
              </button>
            </div>

            {/* Auto-Rotate Toggle */}
            <button
              type="button"
              onClick={() => setAutoRotate(!autoRotate)}
              title={autoRotate ? "Pause Auto-Rotation" : "Start Auto-Rotation"}
              className={`p-2 rounded-xl border text-xs font-mono transition-all flex items-center gap-1.5 ${
                autoRotate
                  ? 'border-cyan-500/50 bg-cyan-950/40 text-cyan-300 shadow-[0_0_12px_rgba(0,212,255,0.2)]'
                  : 'border-white/10 bg-black/50 text-slate-400 hover:text-white'
              }`}
            >
              {autoRotate ? <Pause size={14} /> : <Play size={14} />}
              <span className="hidden md:inline">{autoRotate ? 'Rotating' : 'Paused'}</span>
            </button>

            {/* Reset Camera Button */}
            <button
              type="button"
              onClick={() => { setResetTrigger(prev => prev + 1); setCameraPreset('default'); }}
              title="Reset 3D Angle"
              className="p-2 rounded-xl border border-white/10 bg-black/50 text-slate-400 hover:text-white hover:border-cyan-500/40 transition-all flex items-center gap-1.5"
            >
              <RotateCcw size={14} />
              <span className="hidden md:inline text-xs font-mono">Reset</span>
            </button>
          </div>
        </div>

        {/* ── 3D CANVAS VIEWPORT ─────────────────────────────────── */}
        <div className="relative w-full h-[480px] sm:h-[580px] md:h-[680px] bg-gradient-to-b from-[#05060b] via-[#080a13] to-[#040407] cursor-grab active:cursor-grabbing select-none">
          
          {/* Subtle Cyber Blueprint Grid Backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(0,212,255,0.09)_0%,transparent_65%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-40" />

          {/* R3F WebGL Canvas */}
          <Canvas
            camera={{ position: [0, 0.4, displayMode === 'dual' ? 5.8 : displayMode === 'laptop' ? 5.3 : 4.4], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 2]}
            className="w-full h-full"
          >
            <Suspense fallback={null}>
              <ShowcaseStage
                displayMode={displayMode}
                activeImage={activeImage}
                autoRotate={autoRotate}
                resetTrigger={resetTrigger}
                cameraPreset={cameraPreset}
                project={project}
              />
            </Suspense>
          </Canvas>

          {/* Floating Interactive Guide Pill */}
          <div className="absolute bottom-4 left-4 z-20 pointer-events-none hidden sm:flex items-center gap-2 font-mono text-[0.65rem] text-slate-300 bg-black/80 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
            <Move3d size={13} className="text-cyan-400 animate-pulse" />
            <span>DRAG TO ROTATE 360°</span>
            <span className="text-white/20">•</span>
            <ZoomIn size={13} className="text-cyan-400" />
            <span>PINCH / SCROLL TO ZOOM</span>
          </div>

          {/* Top Hardware Telemetry Badge */}
          <div className="absolute top-4 right-4 z-20 pointer-events-none font-mono text-[0.65rem] text-cyan-400/90 bg-black/75 px-3 py-1 rounded-md border border-cyan-500/20 backdrop-blur-md shadow-md flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            {displayMode === 'dual' 
              ? 'MACBOOK PRO 16" + IPHONE 16 PRO DUAL PARALLAX' 
              : displayMode === 'laptop' 
                ? 'LIQUID RETINA XDR • 16:10 • 120HZ PROMOTION' 
                : 'SUPER RETINA XDR • CERAMIC SHIELD • TITANIUM'}
          </div>
        </div>

        {/* ── MULTI-SCREEN SELECTOR DOCK ─────────────────────────── */}
        {availableImages.length > 1 && (
          <div className="p-4 sm:p-5 border-t border-white/10 bg-black/75 backdrop-blur-md">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Layers size={14} className="text-cyan-400" /> Projected Screen View:
              </span>
              <span className="font-mono text-[0.65rem] text-cyan-400">
                {availableImages.findIndex(img => img.url === activeImage) + 1} of {availableImages.length} screens
              </span>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
              {availableImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img.url)}
                  className={`group relative rounded-xl overflow-hidden border transition-all shrink-0 w-28 sm:w-36 aspect-video ${
                    activeImage === img.url
                      ? 'border-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.45)] scale-105'
                      : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-1.5">
                    <span className="font-mono text-[0.6rem] text-white truncate font-medium">
                      {img.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default DeviceShowcase3D;
