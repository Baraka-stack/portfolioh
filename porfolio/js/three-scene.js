// ============================================
// THREE.JS SCENE SETUP - ENHANCED VERSION WITH SCROLL ANIMATIONS
// ============================================

let scene, camera, renderer;
let mainGeometry, morphGeometry;
let particleSystem, particleTrails;
let arabicTextMeshes = [];
let orbitObjects = [];
let animationId;
let mouse = { x: 0, y: 0 };
let time = 0;
let scrollProgress = 0; // Global scroll progress for 3D animations
let debugOverlay;

// Scroll-based 3D animation variables
let scrollAnimations = {
    cameraZ: 100,
    cameraY: 0,
    geometryRotation: 0,
    particleIntensity: 1,
    lightIntensity: 1,
    morphProgress: 0
};

// Target values for smooth transitions
let targetAnimations = {
    cameraZ: 100,
    cameraY: 0,
    geometryRotation: 0,
    particleIntensity: 1,
    lightIntensity: 1,
    morphProgress: 0
};

let sectionEffect = {
    name: 'none',
    cameraZ: 0,
    cameraY: 0,
    geometryRotationBonus: 0,
    particleIntensity: 1,
    lightIntensity: 1,
    morphProgress: 0
};

// Enhanced scene initialization
function initThreeScene() {
    const container = document.getElementById('three-container');

    if (!container) return;

    // Scene setup with better background
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e27);
    scene.fog = new THREE.Fog(0x0a0e27, 50, 800);

    // Enhanced camera with better positioning
    camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        2000
    );
    camera.position.set(0, 0, 100);

    // Enhanced renderer with better quality
    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Advanced lighting setup
    setupLighting();

    // Create main morphing geometry
    createMorphingGeometry();

    // Create enhanced particle system
    createEnhancedParticles();

    // Create floating Arabic text
    createArabicText();

    // Create orbiting geometric objects
    createOrbitObjects();

    // Add mouse interaction
    setupMouseInteraction();

    // Create debugging overlay for scroll progress
    createScrollDebugOverlay();

    // Setup scroll-based 3D animations
    setupThreeScrollAnimations();

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Start enhanced animation loop
    animateScene();
}

function setupLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // Main directional light
    const directionalLight = new THREE.DirectionalLight(0xC9A84C, 1);
    directionalLight.position.set(50, 50, 50);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Point lights for dynamic illumination
    const pointLight1 = new THREE.PointLight(0xC9A84C, 2, 200);
    pointLight1.position.set(30, 30, 30);
    pointLight1.userData.orbitRadius = 40;
    pointLight1.userData.orbitSpeed = 0.5;
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x1DB954, 1.5, 150);
    pointLight2.position.set(-30, -30, 30);
    pointLight2.userData.orbitRadius = 35;
    pointLight2.userData.orbitSpeed = -0.3;
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xffffff, 1, 100);
    pointLight3.position.set(0, 0, -50);
    pointLight3.userData.orbitRadius = 25;
    pointLight3.userData.orbitSpeed = 0.8;
    scene.add(pointLight3);
}

function createMorphingGeometry() {
    // Start with icosahedron
    const icosahedronGeometry = new THREE.IcosahedronGeometry(12, 3);

    // Target geometry - dodecahedron for Islamic geometric feel
    const dodecahedronGeometry = new THREE.DodecahedronGeometry(15, 0);

    // Store original positions for morphing
    mainGeometry = icosahedronGeometry.clone();
    morphGeometry = dodecahedronGeometry.clone();

    // Create morph targets
    mainGeometry.morphAttributes.position = [morphGeometry.attributes.position];

    // Enhanced material with better shaders
    const material = new THREE.MeshPhongMaterial({
        color: 0xC9A84C,
        emissive: 0x332200,
        shininess: 150,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide
    });

    const mesh = new THREE.Mesh(mainGeometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.morphTime = 0;
    scene.add(mesh);

    // Add wireframe overlay
    const wireframeGeometry = new THREE.WireframeGeometry(icosahedronGeometry);
    const wireframeMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.3,
        linewidth: 2
    });
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
    mesh.add(wireframe);
}

function createEnhancedParticles() {
    const particleCount = 2000;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Create particles in Islamic star pattern
    const colors_array = [
        { r: 0.79, g: 0.66, b: 0.30 }, // Gold
        { r: 0.12, g: 0.73, b: 0.33 }, // Green
        { r: 0.96, g: 0.96, b: 0.96 }, // White
        { r: 0.8, g: 0.4, b: 0.6 }     // Pink accent
    ];

    for (let i = 0; i < particleCount; i++) {
        // Create star-like formations
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = 20 + Math.random() * 40;
        const height = (Math.random() - 0.5) * 60;

        // Star pattern distortion
        const starPoints = 8;
        const starAngle = angle * starPoints;
        const starRadius = radius * (0.5 + 0.5 * Math.cos(starAngle));

        positions[i * 3] = Math.cos(angle) * starRadius;
        positions[i * 3 + 1] = height;
        positions[i * 3 + 2] = Math.sin(angle) * starRadius;

        // Color based on position
        const colorChoice = colors_array[Math.floor(Math.random() * colors_array.length)];
        colors[i * 3] = colorChoice.r;
        colors[i * 3 + 1] = colorChoice.g;
        colors[i * 3 + 2] = colorChoice.b;

        sizes[i] = Math.random() * 2 + 0.5;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Custom shader material for better particles
    const particleMaterial = new THREE.ShaderMaterial({
        uniforms: {
            time: { value: 0 },
            size: { value: 2.0 }
        },
        vertexShader: `
            attribute float size;
            varying vec3 vColor;
            varying float vSize;

            void main() {
                vColor = color;
                vSize = size;

                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = size * (300.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            varying vec3 vColor;
            varying float vSize;

            void main() {
                float distance = length(gl_PointCoord - vec2(0.5));
                if (distance > 0.5) discard;

                float alpha = 1.0 - smoothstep(0.0, 0.5, distance);
                gl_FragColor = vec4(vColor, alpha * 0.8);
            }
        `,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending
    });

    particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // Create particle trails effect
    createParticleTrails();
}

function createParticleTrails() {
    const trailGeometry = new THREE.BufferGeometry();
    const trailPositions = [];
    const trailColors = [];

    // Create trail lines
    for (let i = 0; i < 50; i++) {
        const angle = (i / 50) * Math.PI * 2;
        const radius = 25;

        trailPositions.push(
            Math.cos(angle) * radius, 0, Math.sin(angle) * radius,
            Math.cos(angle) * (radius + 10), 0, Math.sin(angle) * (radius + 10)
        );

        trailColors.push(0.79, 0.66, 0.30, 0.12, 0.73, 0.33);
    }

    trailGeometry.setAttribute('position', new THREE.Float32BufferAttribute(trailPositions, 3));
    trailGeometry.setAttribute('color', new THREE.Float32BufferAttribute(trailColors, 3));

    const trailMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending
    });

    particleTrails = new THREE.LineSegments(trailGeometry, trailMaterial);
    scene.add(particleTrails);
}

function createArabicText() {
    // Arabic letters to display: Allah, Muhammad, etc.
    const arabicLetters = ['الله', 'محمد', 'الرحمن', 'الرحيم'];

    arabicLetters.forEach((letter, index) => {
        // Use placeholder geometry until a proper Three.Font is loaded
        const geometry = new THREE.BoxGeometry(4, 4, 1);
        const material = new THREE.MeshPhongMaterial({
            color: 0xC9A84C,
            emissive: 0x332200,
            transparent: true,
            opacity: 0.7
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            (index - 1.5) * 15,
            Math.sin(index) * 10,
            -20 + index * 5
        );
        mesh.userData.orbitRadius = 25 + index * 5;
        mesh.userData.orbitSpeed = 0.2 + index * 0.1;
        mesh.userData.rotationSpeed = 0.01 + index * 0.005;

        arabicTextMeshes.push(mesh);
        scene.add(mesh);
    });
}

function createOrbitObjects() {
    // Create smaller geometric objects that orbit around the main geometry
    const geometries = [
        new THREE.OctahedronGeometry(2),
        new THREE.TetrahedronGeometry(2),
        new THREE.CylinderGeometry(1, 1, 3, 8)
    ];

    geometries.forEach((geometry, index) => {
        const material = new THREE.MeshPhongMaterial({
            color: index === 0 ? 0x1DB954 : index === 1 ? 0xC9A84C : 0xffffff,
            emissive: index === 0 ? 0x0a3d1a : index === 1 ? 0x332200 : 0x333333,
            transparent: true,
            opacity: 0.8
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            Math.cos(index * Math.PI * 2 / 3) * 20,
            Math.sin(index * Math.PI * 2 / 3) * 20,
            0
        );
        mesh.userData.orbitRadius = 20;
        mesh.userData.orbitSpeed = 0.3 + index * 0.1;
        mesh.userData.rotationSpeed = 0.02 + index * 0.01;

        orbitObjects.push(mesh);
        scene.add(mesh);
    });
}

function setupMouseInteraction() {
    const container = document.getElementById('three-container');

    container.addEventListener('mousemove', (event) => {
        const rect = container.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    });

    container.addEventListener('click', () => {
        // Add click interaction - maybe trigger morphing
        const mainMesh = scene.children.find(child => child.geometry && child.geometry.morphAttributes);
        if (mainMesh) {
            mainMesh.userData.morphTime = mainMesh.userData.morphTime === 0 ? 1 : 0;
        }
    });
}

function setupThreeScrollAnimations() {
    // Listen for scroll progress updates from GSAP ScrollTrigger
    window.addEventListener('scrollProgressUpdate', (e) => {
        scrollProgress = e.detail.progress;
        updateScrollBasedAnimations();
        updateScrollDebugOverlay();
    });

    // Listen for section enter/leave events
    window.addEventListener('sectionEnter', (e) => {
        applySectionEffect(e.detail.section, e.detail.effect, true);
    });

    window.addEventListener('sectionLeave', (e) => {
        applySectionEffect(e.detail.section, null, false);
    });

    // Also listen for direct scroll events as primary method
    window.addEventListener('scroll', () => {
        updateScrollFromWindow();
    }, { passive: true });

    window.addEventListener('resize', () => {
        updateScrollFromWindow();
        updateScrollDebugOverlay();
    });

    // Initialize scroll progress
    updateScrollFromWindow();
}

function updateScrollFromWindow() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const newProgress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    if (Math.abs(newProgress - scrollProgress) > 0.0001) {
        scrollProgress = newProgress;
        updateScrollBasedAnimations();
        updateScrollDebugOverlay();
    }
}

function createScrollDebugOverlay() {
    debugOverlay = document.createElement('div');
    debugOverlay.id = 'scrollDebugOverlay';
    debugOverlay.style.position = 'fixed';
    debugOverlay.style.bottom = '20px';
    debugOverlay.style.right = '20px';
    debugOverlay.style.padding = '10px 14px';
    debugOverlay.style.background = 'rgba(10, 14, 39, 0.9)';
    debugOverlay.style.color = '#f5f5f5';
    debugOverlay.style.fontFamily = 'Inter, sans-serif';
    debugOverlay.style.fontSize = '12px';
    debugOverlay.style.borderRadius = '12px';
    debugOverlay.style.border = '1px solid rgba(201, 168, 76, 0.2)';
    debugOverlay.style.zIndex = '9999';
    debugOverlay.style.pointerEvents = 'none';
    debugOverlay.style.opacity = '0.85';
    debugOverlay.style.backdropFilter = 'blur(8px)';
    debugOverlay.textContent = 'Scroll debug: 0%';
    document.body.appendChild(debugOverlay);
}

function updateScrollDebugOverlay() {
    if (!debugOverlay) return;
    debugOverlay.textContent = `Scroll debug: ${Math.round(scrollProgress * 100)}% | sec: ${sectionEffect.name} | camZ: ${scrollAnimations.cameraZ.toFixed(1)}`;
}

function applySectionEffect(section, effect, entering) {
    if (entering) {
        sectionEffect.name = section;
        sectionEffect.cameraZ = 0;
        sectionEffect.cameraY = 0;
        sectionEffect.geometryRotationBonus = 0;
        sectionEffect.particleIntensity = 1;
        sectionEffect.lightIntensity = 1;
        sectionEffect.morphProgress = 0;

        switch (effect) {
            case 'morph':
                sectionEffect.cameraZ = -20;
                sectionEffect.cameraY = 12;
                sectionEffect.particleIntensity = 1.25;
                sectionEffect.lightIntensity = 1.1;
                sectionEffect.morphProgress = 0.25;
                sectionEffect.geometryRotationBonus = Math.PI * 0.5;
                break;
            case 'particles':
                sectionEffect.cameraZ = -10;
                sectionEffect.cameraY = 8;
                sectionEffect.particleIntensity = 1.8;
                sectionEffect.lightIntensity = 1.05;
                sectionEffect.morphProgress = 0.1;
                sectionEffect.geometryRotationBonus = Math.PI * 0.4;
                break;
            case 'camera':
                sectionEffect.cameraZ = -30;
                sectionEffect.cameraY = 25;
                sectionEffect.particleIntensity = 1.1;
                sectionEffect.lightIntensity = 1.2;
                sectionEffect.morphProgress = 0.15;
                sectionEffect.geometryRotationBonus = Math.PI * 1.0;
                break;
            case 'lighting':
                sectionEffect.cameraZ = -5;
                sectionEffect.cameraY = 5;
                sectionEffect.particleIntensity = 1.0;
                sectionEffect.lightIntensity = 1.7;
                sectionEffect.morphProgress = 0.05;
                sectionEffect.geometryRotationBonus = Math.PI * 0.2;
                break;
        }
    } else if (sectionEffect.name === section) {
        sectionEffect = {
            name: 'none',
            cameraZ: 0,
            cameraY: 0,
            geometryRotationBonus: 0,
            particleIntensity: 1,
            lightIntensity: 1,
            morphProgress: 0
        };
    }
}

function updateScrollBasedAnimations() {
    // Camera movement based on scroll - increased range for visibility
    targetAnimations.cameraZ = 100 - scrollProgress * 90 + sectionEffect.cameraZ;
    targetAnimations.cameraY = scrollProgress * 40 + sectionEffect.cameraY;

    // Geometry rotation based on scroll with section bonus
    targetAnimations.geometryRotation = scrollProgress * Math.PI * 6 + sectionEffect.geometryRotationBonus;

    // Particle intensity changes with scroll and section state
    targetAnimations.particleIntensity = (1 + scrollProgress * 1.5) * sectionEffect.particleIntensity;

    // Light intensity modulation
    targetAnimations.lightIntensity = (1 + scrollProgress * 0.8) * sectionEffect.lightIntensity;

    // Morph progress based on scroll, plus section influence
    targetAnimations.morphProgress = 0.4 + scrollProgress * 0.6 + sectionEffect.morphProgress;

    // Smooth interpolation to target values
    const lerpFactor = 0.08; // Faster interpolation for a more visible feel
    scrollAnimations.cameraZ += (targetAnimations.cameraZ - scrollAnimations.cameraZ) * lerpFactor;
    scrollAnimations.cameraY += (targetAnimations.cameraY - scrollAnimations.cameraY) * lerpFactor;
    scrollAnimations.geometryRotation += (targetAnimations.geometryRotation - scrollAnimations.geometryRotation) * lerpFactor;
    scrollAnimations.particleIntensity += (targetAnimations.particleIntensity - scrollAnimations.particleIntensity) * lerpFactor;
    scrollAnimations.lightIntensity += (targetAnimations.lightIntensity - scrollAnimations.lightIntensity) * lerpFactor;
    scrollAnimations.morphProgress += (targetAnimations.morphProgress - scrollAnimations.morphProgress) * lerpFactor;
}

function animateScene() {
    animationId = requestAnimationFrame(animateScene);
    time += 0.01;

    // Update camera position based on scroll
    camera.position.z += (scrollAnimations.cameraZ - camera.position.z) * 0.05;
    camera.position.y += (scrollAnimations.cameraY - camera.position.y) * 0.05;

    // Update main geometry morphing and rotation
    const mainMesh = scene.children.find(child => child.geometry && child.geometry.morphAttributes);
    if (mainMesh) {
        // Smooth morphing based on scroll
        mainMesh.morphTargetInfluences[0] = THREE.MathUtils.lerp(
            mainMesh.morphTargetInfluences[0],
            scrollAnimations.morphProgress,
            0.02
        );

        // Complex rotation based on mouse, time, and scroll
        mainMesh.rotation.x += 0.002 + mouse.y * 0.001;
        mainMesh.rotation.y += 0.003 + mouse.x * 0.001 + scrollAnimations.geometryRotation * 0.01;
        mainMesh.rotation.z += 0.001;

        // Audio-reactive scaling with scroll influence
        const audioLevel = Math.min(Math.max(window.audioLevel || 0, 0), 1);
        const scrollScale = 1 + scrollProgress * 0.2;
        const scale = scrollScale * (1 + audioLevel * 0.2);
        mainMesh.scale.setScalar(scale);
    }

    // Animate particle system with scroll influence
    if (particleSystem) {
        particleSystem.rotation.y += 0.001;
        particleSystem.material.uniforms.time.value = time;

        // Audio-reactive and scroll-reactive particle size
        const audioLevel = Math.min(Math.max(window.audioLevel || 0, 0), 1);
        particleSystem.material.uniforms.size.value = 2.0 * scrollAnimations.particleIntensity * (1 + audioLevel * 0.5);

        // Animate particle positions with scroll influence
        const positions = particleSystem.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            const angle = time + i * 0.01;
            positions[i + 1] += Math.sin(angle + scrollProgress * Math.PI) * 0.05;
        }
        particleSystem.geometry.attributes.position.needsUpdate = true;
    }

    // Animate particle trails with scroll
    if (particleTrails) {
        particleTrails.rotation.y += 0.005 + scrollProgress * 0.01;
        particleTrails.material.opacity = (0.4 + Math.sin(time * 2) * 0.2) * scrollAnimations.particleIntensity;
    }

    // Animate Arabic text meshes with scroll influence
    arabicTextMeshes.forEach((mesh, index) => {
        const angle = time * mesh.userData.orbitSpeed + index + scrollProgress * Math.PI;
        mesh.position.x = Math.cos(angle) * mesh.userData.orbitRadius;
        mesh.position.z = Math.sin(angle) * mesh.userData.orbitRadius;
        mesh.position.y = Math.sin(time * 0.5 + index + scrollProgress * 2) * 5;

        mesh.rotation.x += mesh.userData.rotationSpeed;
        mesh.rotation.y += mesh.userData.rotationSpeed * 0.5;
        mesh.rotation.z += scrollProgress * 0.01; // Additional rotation based on scroll
    });

    // Animate orbiting objects with scroll influence
    orbitObjects.forEach((mesh, index) => {
        const angle = time * mesh.userData.orbitSpeed + index * Math.PI * 2 / 3 + scrollProgress * Math.PI;
        mesh.position.x = Math.cos(angle) * mesh.userData.orbitRadius;
        mesh.position.y = Math.sin(angle) * mesh.userData.orbitRadius * 0.5;
        mesh.position.z = Math.sin(angle * 0.7 + scrollProgress) * 10;

        mesh.rotation.x += mesh.userData.rotationSpeed;
        mesh.rotation.y += mesh.userData.rotationSpeed * 1.5;
        mesh.rotation.z += mesh.userData.rotationSpeed * 0.8 + scrollProgress * 0.005;
    });

    // Animate lights with scroll and pulsing
    scene.children.forEach(child => {
        if (child instanceof THREE.PointLight && child.userData.orbitRadius) {
            const angle = time * child.userData.orbitSpeed + scrollProgress * Math.PI;
            child.position.x = Math.cos(angle) * child.userData.orbitRadius;
            child.position.z = Math.sin(angle) * child.userData.orbitRadius;
            child.position.y = Math.sin(time * 0.5 + scrollProgress * 2) * 10;

            // Pulsing intensity with scroll influence
            child.intensity = child.userData.baseIntensity * scrollAnimations.lightIntensity * (1 + Math.sin(time * 3 + child.userData.orbitSpeed) * 0.3);
        }
    });

    // Camera subtle movement based on mouse with scroll influence
    camera.position.x += (mouse.x * 10 * (1 + scrollProgress * 0.5) - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 5 * (1 + scrollProgress * 0.3) - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

function onWindowResize() {
    const container = document.getElementById('three-container');
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        // Delay initialization slightly to ensure all scripts are loaded
        setTimeout(initThreeScene, 100);
    });
} else {
    setTimeout(initThreeScene, 100);
}
