/* ==========================================================================
   Rohit Jangir - 3D Digital Systems Universe Portfolio JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. Preloader Fadeout
    // -------------------------------------------------------------
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('fade-out');
        }, 1200);
    }

    // -------------------------------------------------------------
    // 2. Navigation Header & Mobile Menu
    // -------------------------------------------------------------
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
            mobileNavToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileNavToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Active Section Scroll Observer & URL Hash Synchronization
    const sections = document.querySelectorAll('.story-chapter');
    let scrollTimeout;

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 220;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href').substring(1);
                if (href === currentSectionId) {
                    link.classList.add('active');
                }
            });

            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                if (window.location.hash !== '#' + currentSectionId && history.replaceState) {
                    history.replaceState(null, null, '#' + currentSectionId);
                }
            }, 100);
        }
    });

    // -------------------------------------------------------------
    // 3. Grounded 3D "Data Loom" Product Model (Hero Studio Visual)
    // -------------------------------------------------------------
    const heroCanvas = document.getElementById('heroCanvas');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (heroCanvas && typeof THREE !== 'undefined' && !prefersReducedMotion) {
        const isMobile = window.innerWidth <= 768;
        const parentElem = heroCanvas.parentElement;
        const width = parentElem ? parentElem.offsetWidth : 500;
        const height = parentElem ? parentElem.offsetHeight : 400;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);

        const renderer = new THREE.WebGLRenderer({
            canvas: heroCanvas,
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Soft Studio Lighting
        const ambientLight = new THREE.AmbientLight(0xf1efe8, 0.9);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.4);
        keyLight.position.set(6, 9, 6);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.width = 1024;
        keyLight.shadow.mapSize.height = 1024;
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.5);
        fillLight.position.set(-6, 4, -2);
        scene.add(fillLight);

        // Ground Contact Shadow Plane
        const shadowPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(16, 16),
            new THREE.ShadowMaterial({ opacity: 0.12 })
        );
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = -1.25;
        shadowPlane.receiveShadow = true;
        scene.add(shadowPlane);

        // Data Loom Root Machine Group
        const dataLoomGroup = new THREE.Group();

        // Limited Material System
        const graphiteMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.82, metalness: 0.25 });
        const aluminumMat = new THREE.MeshStandardMaterial({ color: 0xd4d8de, roughness: 0.35, metalness: 0.85 });
        const copperMat = new THREE.MeshStandardMaterial({ color: 0xc87d55, roughness: 0.3, metalness: 0.85 });
        const acrylicConduitMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.0 });

        // 1. Matte Graphite Base Rail (Substantial grounding beam)
        const baseRail = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.28, 1.25), graphiteMat);
        baseRail.position.set(0, -1.0, 0);
        baseRail.castShadow = true;
        baseRail.receiveShadow = true;
        dataLoomGroup.add(baseRail);

        // 2. Four Connected Stations Anchored to the Base Rail (Enlarged physical presence)
        // Station 1: Intake (Raw information enters)
        const st1Group = new THREE.Group();
        const st1Base = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.75, 0.85), aluminumMat);
        st1Base.castShadow = true;
        const st1Funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.28, 0.45, 32), copperMat);
        st1Funnel.position.y = 0.55;
        st1Funnel.castShadow = true;
        st1Group.add(st1Base, st1Funnel);
        st1Group.position.set(-2.25, -0.48, 0);
        dataLoomGroup.add(st1Group);

        // Station 2: Structure (Information becomes organized)
        const st2Group = new THREE.Group();
        const st2Base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.9, 0.85), aluminumMat);
        st2Base.castShadow = true;
        const st2GuideLeft = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.85, 0.55), copperMat);
        st2GuideLeft.position.set(-0.36, 0.4, 0);
        const st2GuideRight = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.85, 0.55), copperMat);
        st2GuideRight.position.set(0.36, 0.4, 0);
        st2Group.add(st2Base, st2GuideLeft, st2GuideRight);
        st2Group.position.set(-0.75, -0.41, 0);
        dataLoomGroup.add(st2Group);

        // Station 3: Automation (Mechanical action processes it)
        const st3Group = new THREE.Group();
        const st3Base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.8, 0.85), aluminumMat);
        st3Base.castShadow = true;
        const st3Ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 16, 32), copperMat);
        st3Ring.rotation.y = Math.PI / 2;
        st3Ring.position.y = 0.48;
        st3Ring.castShadow = true;
        st3Group.add(st3Base, st3Ring);
        st3Group.position.set(0.75, -0.46, 0);
        dataLoomGroup.add(st3Group);

        // Station 4: Output (Clean cards emerge)
        const st4Group = new THREE.Group();
        const st4Base = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.7, 0.9), aluminumMat);
        st4Base.castShadow = true;
        const st4Tray = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.1, 0.55), copperMat);
        st4Tray.position.y = 0.4;
        st4Group.add(st4Base, st4Tray);

        // Small Organized Output Stack (3 cards)
        const cardStackGroup = new THREE.Group();
        for (let c = 0; c < 3; c++) {
            const card = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.44), aluminumMat);
            card.position.set(0, 0.47 + c * 0.06, 0);
            card.castShadow = true;
            cardStackGroup.add(card);
        }
        cardStackGroup.scale.set(0.001, 0.001, 0.001); // Hidden initially
        st4Group.add(cardStackGroup);

        st4Group.position.set(2.25, -0.51, 0);
        dataLoomGroup.add(st4Group);

        // 3. Continuous Transparent Acrylic Conduit Through All 4 Stations
        const conduitCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-2.25, 0.25, 0),
            new THREE.Vector3(-0.75, 0.12, 0.06),
            new THREE.Vector3(0.75, 0.18, -0.06),
            new THREE.Vector3(2.25, 0.05, 0)
        ]);
        const conduitGeo = new THREE.TubeGeometry(conduitCurve, 64, 0.24, 16, false);
        const conduitMesh = new THREE.Mesh(conduitGeo, acrylicConduitMat);
        dataLoomGroup.add(conduitMesh);

        // 4. Three Copper Data Tokens
        const tokens = [];
        const tokenGeo = new THREE.SphereGeometry(0.16, 16, 16);
        for (let i = 0; i < 3; i++) {
            const tokenMesh = new THREE.Mesh(tokenGeo, copperMat);
            tokenMesh.scale.set(0.001, 0.001, 0.001);
            dataLoomGroup.add(tokenMesh);
            tokens.push({
                mesh: tokenMesh,
                progress: i * 0.35
            });
        }

        scene.add(dataLoomGroup);

        // Dynamic Tight Bounding Box Camera Fitting (THREE.Box3)
        const fitCameraToMachine = () => {
            const box = new THREE.Box3().setFromObject(dataLoomGroup);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());

            const maxDim = Math.max(size.x, size.y, size.z);
            const fov = camera.fov * (Math.PI / 180);
            const isMobileScreen = window.innerWidth <= 768;
            
            let cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2)) * (isMobileScreen ? 0.98 : 1.04);

            const currentAspect = camera.aspect;
            if (currentAspect < 1) {
                cameraZ /= currentAspect;
            }

            // Lower camera elevation angle for eye-level studio product perspective
            const azimuth = isMobileScreen ? 0.12 : 0.32;
            const elevation = isMobileScreen ? 0.16 : 0.22;
            camera.position.set(center.x + cameraZ * azimuth, center.y + cameraZ * elevation, center.z + cameraZ * 0.92);
            camera.lookAt(center);
            camera.updateProjectionMatrix();
        };

        fitCameraToMachine();

        // Mouse Tilt Handler (Max 2-3 degrees ~ 0.045 rad, disabled on mobile)
        let targetRotX = 0;
        let targetRotY = 0;

        if (!isMobile) {
            window.addEventListener('mousemove', (e) => {
                const rect = heroCanvas.getBoundingClientRect();
                if (e.clientY < rect.top - 150 || e.clientY > rect.bottom + 150) return;
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                targetRotY = x * 0.045; // max ~2.5 deg
                targetRotX = y * 0.045;
                requestRender();
            });
        }

        // Window Resize Handler
        window.addEventListener('resize', () => {
            if (!heroCanvas.parentElement) return;
            const newW = heroCanvas.parentElement.offsetWidth;
            const newH = heroCanvas.parentElement.offsetHeight;
            camera.aspect = newW / newH;
            fitCameraToMachine();
            renderer.setSize(newW, newH);
            requestRender();
        });

        // Controlled Short Animation Sequence (1. Stations -> 2. Conduit -> 3. Tokens -> 4. Output Stack -> 5. Still)
        let animTime = 0;
        let isSequenceDone = false;
        let isLooping = false;
        let isHeroVisible = false;

        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isHeroVisible = entry.isIntersecting;
                if (isHeroVisible) {
                    requestRender();
                }
            });
        }, { threshold: 0.1 });
        heroObserver.observe(heroCanvas);

        const animate = () => {
            if (!isLooping || !isHeroVisible) {
                isLooping = false;
                return;
            }

            animTime += 0.016;

            // 1. Stations & Base Settle (0 - 0.6s)
            if (animTime < 0.6) {
                const ease1 = Math.min(1, animTime / 0.6);
                dataLoomGroup.position.y = (1 - ease1) * -0.5;
                st1Group.scale.setScalar(ease1);
                st2Group.scale.setScalar(ease1);
                st3Group.scale.setScalar(ease1);
                st4Group.scale.setScalar(ease1);
            } else {
                dataLoomGroup.position.y = 0;
            }

            // 2. Conduit becomes visible (0.6s - 1.2s)
            if (animTime >= 0.6 && animTime < 1.2) {
                const ease2 = (animTime - 0.6) / 0.6;
                acrylicConduitMat.opacity = ease2 * 0.38;
            } else if (animTime >= 1.2) {
                acrylicConduitMat.opacity = 0.38;
            }

            // 3. Tokens Travel (1.2s - 2.0s)
            if (animTime >= 1.2 && animTime < 2.0) {
                const ease3 = Math.min(1, (animTime - 1.2) / 0.8);
                tokens.forEach(t => {
                    t.mesh.scale.setScalar(ease3);
                    t.progress += 0.008;
                    if (t.progress > 1) t.progress = 0;
                    const pt = conduitCurve.getPoint(t.progress);
                    t.mesh.position.copy(pt);
                });
            } else if (animTime >= 2.0) {
                tokens.forEach((t, idx) => {
                    t.mesh.scale.setScalar(1);
                    const pt = conduitCurve.getPoint(Math.min(0.95, (idx + 1) * 0.28));
                    t.mesh.position.copy(pt);
                });
            }

            // 4. Output Stack Appears (2.0s - 2.4s)
            if (animTime >= 2.0 && animTime < 2.4) {
                const ease4 = (animTime - 2.0) / 0.4;
                cardStackGroup.scale.set(ease4, ease4, ease4);
            } else if (animTime >= 2.4) {
                cardStackGroup.scale.set(1, 1, 1);
                isSequenceDone = true;
            }

            // Pointer Tilt Lerp
            dataLoomGroup.rotation.y += (targetRotY - dataLoomGroup.rotation.y) * 0.08;
            dataLoomGroup.rotation.x += (targetRotX - dataLoomGroup.rotation.x) * 0.08;

            renderer.render(scene, camera);

            if (animTime < 2.6 || Math.abs(targetRotY - dataLoomGroup.rotation.y) > 0.0005) {
                requestAnimationFrame(animate);
            } else {
                isLooping = false; // Machine settles into still state
            }
        };

        const requestRender = () => {
            if (!isLooping && isHeroVisible) {
                isLooping = true;
                requestAnimationFrame(animate);
            }
        };

        animate();
    }

    // -------------------------------------------------------------
    // 4. Interactive Project Simulators
    // -------------------------------------------------------------

    // Finance Case Study: Architecture Stage Scroll Observer
    const stageCards = document.querySelectorAll('.arch-stage-card');
    const trackFill = document.getElementById('pipelineTrackFill');
    const htmlCopperMarker = document.getElementById('htmlCopperMarker');
    const pipelineStageItems = document.querySelectorAll('.pipeline-stage-item');
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (stageCards.length > 0 && !isReducedMotion) {
        const stageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const stageNum = parseInt(entry.target.getAttribute('data-stage'), 10);
                    
                    // Activate current left stage card
                    stageCards.forEach(c => c.classList.remove('active'));
                    entry.target.classList.add('active');

                    // Activate current HTML pipeline stage node
                    pipelineStageItems.forEach(item => {
                        const nodeNum = parseInt(item.getAttribute('data-node'), 10);
                        if (nodeNum === stageNum) {
                            item.classList.add('active');
                        } else {
                            item.classList.remove('active');
                        }
                    });

                    // Update horizontal HTML track fill & copper marker position
                    const pct = ((stageNum - 1) / 4) * 100;
                    if (trackFill) trackFill.style.width = `${pct}%`;
                    if (htmlCopperMarker) htmlCopperMarker.style.left = `${pct}%`;
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '-10% 0px -20% 0px'
        });

        stageCards.forEach(card => stageObserver.observe(card));
    }

    // World 2: Gemini Chatbot Simulator
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatMessages = document.getElementById('chatMessages');

    if (chatSendBtn && chatInput && chatMessages) {
        const handleChatSend = () => {
            const text = chatInput.value.trim();
            if (!text) return;

            // Pushes user message
            const userMsg = document.createElement('div');
            userMsg.className = 'chat-msg user';
            userMsg.textContent = text;
            chatMessages.appendChild(userMsg);
            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Generates AI Response
            setTimeout(() => {
                const botMsg = document.createElement('div');
                botMsg.className = 'chat-msg bot';
                botMsg.textContent = "Gemini AI: Yes! We have 256GB Cyan & Violet models in stock at Shree Balajee Telecom. Store hours: 10 AM - 9 PM.";
                chatMessages.appendChild(botMsg);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 800);
        };

        chatSendBtn.addEventListener('click', handleChatSend);
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handleChatSend();
        });
    }

    // World 4: Human Confirmation Gate Simulator
    const approvePlanBtn = document.getElementById('approvePlanBtn');
    const scoreCardBox = document.getElementById('scoreCardBox');
    const gateActionBox = document.getElementById('gateActionBox');

    if (approvePlanBtn && scoreCardBox && gateActionBox) {
        approvePlanBtn.addEventListener('click', () => {
            gateActionBox.style.display = 'none';
            scoreCardBox.style.display = 'block';
        });
    }

    // -------------------------------------------------------------
    // 5. Contact Form Handler
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const contactStatus = document.getElementById('contactStatus');

    if (contactForm && contactStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !email || !message) {
                contactStatus.textContent = 'Please fill out all required fields.';
                contactStatus.className = 'form-status-msg error';
                return;
            }

            contactStatus.textContent = `Thank you, ${name}! Your requirements have been received. Rohit will respond at ${email} within 24 hours.`;
            contactStatus.className = 'form-status-msg success';
            contactForm.reset();
        });
    }

    // -------------------------------------------------------------
    // Shree Balajee Telecom: Procedural 3D Smartphone Viewer & Story
    // -------------------------------------------------------------
    function initTelecomPhoneViewer() {
        const canvas = document.getElementById('phoneCanvas');
        const fallback = document.getElementById('phoneStaticFallback');
        const container = document.querySelector('.phone-stage-container');
        const controlsCard = document.querySelector('.viewer-controls-card');
        if (!canvas || !container || typeof THREE === 'undefined') return;

        const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let isMobile = window.innerWidth <= 768;

        let renderer, scene, camera, phoneGroup;
        let chassisMesh, backMesh, backMaterial, screenMaterial, cameraIslandGroup, buttonsGroup, bottomDetailsGroup;
        let isInitialized = false;
        let isVisible = false;
        let isDragging = false;
        let isLooping = false;
        let resizeObserver = null;

        let previousTouchX = 0;
        let previousTouchY = 0;
        let previousMouseX = 0;
        let previousMouseY = 0;

        // Default 3/4 Product Pose facing rear finish panel (~150deg / 2.62 rad Y, ~-7deg / -0.12 rad X)
        const DEFAULT_ROT_Y = 2.62;
        const DEFAULT_ROT_X = -0.12;
        let targetRotationY = DEFAULT_ROT_Y;
        let targetRotationX = DEFAULT_ROT_X;
        let currentRotationY = DEFAULT_ROT_Y;
        let currentRotationX = DEFAULT_ROT_X;

        let isAnimatingReveal = false;
        let revealProgress = 0;
        let revealSequenceStarted = false;
        let sequenceCompleted = false;

        const finishColors = {
            graphite: 0x383c45, // Readable dark slate graphite with metallic sheen
            cobalt: 0x2563eb,   // Cobalt blue accent finish
            sand: 0xd4c5b9,     // Warm paper sand finish
            copper: 0xc87d55    // Warm metallic copper finish
        };

        function setupScene() {
            if (isInitialized) return;

            const width = container.clientWidth || 500;
            const height = container.clientHeight || 480;
            if (width === 0 || height === 0) return;

            try {
                renderer = new THREE.WebGLRenderer({
                    canvas: canvas,
                    antialias: !isMobile,
                    alpha: true,
                    preserveDrawingBuffer: true,
                    powerPreference: 'high-performance'
                });
                renderer.setSize(width, height, false);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
                renderer.shadowMap.enabled = true;
                renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            } catch (e) {
                if (fallback) fallback.style.display = 'flex';
                if (canvas) canvas.style.display = 'none';
                return;
            }

            scene = new THREE.Scene();

            // Perspective Camera (FOV 36)
            camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
            camera.position.set(0, 0, 9.5);

            // Studio Lighting System (Optimized for Rear Product View)
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
            scene.add(ambientLight);

            // Upper Back-Left Soft Key Light (illuminates rear finish panel and camera housing)
            const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.5);
            keyLight.position.set(-5, 7, -6);
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.width = isMobile ? 512 : 1024;
            keyLight.shadow.mapSize.height = isMobile ? 512 : 1024;
            scene.add(keyLight);

            // Front/Side Fill Light (illuminates metallic frame edges & buttons)
            const fillLight = new THREE.DirectionalLight(0x3b82f6, 0.6);
            fillLight.position.set(6, 3, 5);
            scene.add(fillLight);

            // Top/Rear Rim Light (chassis edge separation)
            const rimLight = new THREE.DirectionalLight(0xffffff, 1.2);
            rimLight.position.set(0, 8, -5);
            scene.add(rimLight);

            phoneGroup = new THREE.Group();

            const smoothness = isMobile ? 2 : 4;

            // 1. Metal Chassis Frame (Brushed metal with visible highlights)
            const frameGeo = createRoundedBoxGeometry(2.2, 4.4, 0.26, 0.18, smoothness);
            const frameMat = new THREE.MeshStandardMaterial({
                color: 0x5a5e6b,
                metalness: 0.88,
                roughness: 0.22
            });
            chassisMesh = new THREE.Mesh(frameGeo, frameMat);
            chassisMesh.castShadow = true;
            phoneGroup.add(chassisMesh);

            // 2. Front Screen Glass & OLED Display
            const screenGeo = new THREE.PlaneGeometry(2.05, 4.25);
            screenMaterial = new THREE.MeshStandardMaterial({
                color: 0x0f1117,
                emissive: 0x080f1e,
                emissiveIntensity: 0.4,
                roughness: 0.12,
                metalness: 0.2
            });
            const screenMesh = new THREE.Mesh(screenGeo, screenMaterial);
            screenMesh.position.z = 0.132;
            phoneGroup.add(screenMesh);

            // Speaker/Notch Line at Top Screen
            const notchGeo = new THREE.PlaneGeometry(0.36, 0.04);
            const notchMat = new THREE.MeshBasicMaterial({ color: 0x1f222e });
            const notchMesh = new THREE.Mesh(notchGeo, notchMat);
            notchMesh.position.set(0, 2.02, 0.134);
            phoneGroup.add(notchMesh);

            // 3. Rear Panel (Finish Material - Facing -Z)
            const backGeo = new THREE.PlaneGeometry(2.05, 4.25);
            backMaterial = new THREE.MeshStandardMaterial({
                color: new THREE.Color(finishColors.graphite),
                roughness: 0.28,
                metalness: 0.45
            });
            backMesh = new THREE.Mesh(backGeo, backMaterial);
            backMesh.position.z = -0.132;
            backMesh.rotation.y = Math.PI;
            phoneGroup.add(backMesh);

            // 4. Rear Camera Housing & Metallic Lenses (Facing -Z)
            cameraIslandGroup = new THREE.Group();
            const camIslandGeo = createRoundedBoxGeometry(0.82, 0.92, 0.08, 0.08, smoothness);
            const camIslandMat = new THREE.MeshStandardMaterial({
                color: 0x2a2d36,
                roughness: 0.22,
                metalness: 0.7
            });
            const camIslandMesh = new THREE.Mesh(camIslandGeo, camIslandMat);
            camIslandMesh.position.set(-0.52, 1.45, -0.16);
            cameraIslandGroup.add(camIslandMesh);

            const lensPositions = [
                [-0.65, 1.62, -0.21],
                [-0.65, 1.28, -0.21],
                [-0.38, 1.45, -0.21]
            ];
            lensPositions.forEach(pos => {
                const ringGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.04, isMobile ? 12 : 24);
                ringGeo.rotateX(Math.PI / 2);
                const ringMat = new THREE.MeshStandardMaterial({ color: 0x1a1c22, metalness: 0.95, roughness: 0.1 });
                const lensMesh = new THREE.Mesh(ringGeo, ringMat);
                lensMesh.position.set(...pos);

                // Glass lens center element
                const glassGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.042, 16);
                glassGeo.rotateX(Math.PI / 2);
                const glassMat = new THREE.MeshStandardMaterial({
                    color: 0x0a1428,
                    emissive: 0x051020,
                    metalness: 0.4,
                    roughness: 0.05
                });
                const glassMesh = new THREE.Mesh(glassGeo, glassMat);
                glassMesh.position.set(...pos);

                cameraIslandGroup.add(lensMesh, glassMesh);
            });
            phoneGroup.add(cameraIslandGroup);

            // 5. Side Buttons (Power & Volume)
            buttonsGroup = new THREE.Group();
            const btnGeo = new THREE.BoxGeometry(0.04, 0.35, 0.06);
            const btnMat = new THREE.MeshStandardMaterial({ color: 0x424652, metalness: 0.85, roughness: 0.2 });
            const pwrBtn = new THREE.Mesh(btnGeo, btnMat);
            pwrBtn.position.set(1.12, 0.8, 0);
            buttonsGroup.add(pwrBtn);

            const volBtn = new THREE.Mesh(btnGeo, btnMat);
            volBtn.position.set(-1.12, 0.8, 0);
            buttonsGroup.add(volBtn);
            phoneGroup.add(buttonsGroup);

            // 6. Bottom Details (USB-C Port & Speaker Grill Holes)
            bottomDetailsGroup = new THREE.Group();
            const portRimGeo = new THREE.BoxGeometry(0.32, 0.07, 0.05);
            const portRimMat = new THREE.MeshStandardMaterial({ color: 0x525662, metalness: 0.8, roughness: 0.2 });
            const portRim = new THREE.Mesh(portRimGeo, portRimMat);
            portRim.position.set(0, -2.201, 0);
            bottomDetailsGroup.add(portRim);

            const portCavityGeo = new THREE.BoxGeometry(0.24, 0.04, 0.06);
            const portCavityMat = new THREE.MeshBasicMaterial({ color: 0x0a0b0d });
            const portCavity = new THREE.Mesh(portCavityGeo, portCavityMat);
            portCavity.position.set(0, -2.201, 0);
            bottomDetailsGroup.add(portCavity);

            for (let s = -3; s <= 3; s++) {
                if (s === 0) continue;
                const holeGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.05, 8);
                const holeMat = new THREE.MeshBasicMaterial({ color: 0x111216 });
                const holeMesh = new THREE.Mesh(holeGeo, holeMat);
                holeMesh.position.set(s * 0.09, -2.201, 0);
                bottomDetailsGroup.add(holeMesh);
            }
            phoneGroup.add(bottomDetailsGroup);

            // 7. Ground Contact Shadow Disc
            const shadowGeo = new THREE.PlaneGeometry(3.8, 3.8);
            const shadowCanvas = createShadowTexture();
            const shadowMap = new THREE.CanvasTexture(shadowCanvas);
            const shadowMat = new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, opacity: 0.45 });
            const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
            shadowMesh.position.set(0, -2.35, 0);
            shadowMesh.rotation.x = -Math.PI / 2;
            scene.add(shadowMesh);

            scene.add(phoneGroup);
            isInitialized = true;

            // Calculate bounding box and fit perspective camera with 28% padding
            fitPhoneToCamera();

            if (isReducedMotion) {
                applyTelecomViewerFinalState();
            } else {
                // Initial silhouette scale before reveal
                phoneGroup.rotation.y = Math.PI;
                phoneGroup.rotation.x = 0;
                phoneGroup.scale.set(1, 1, 0.02);
                cameraIslandGroup.scale.set(0.01, 0.01, 0.01);
                buttonsGroup.scale.set(0.01, 0.01, 0.01);
                bottomDetailsGroup.scale.set(0.01, 0.01, 0.01);
            }
        }

        function createShadowTexture() {
            const c = document.createElement('canvas');
            c.width = 128;
            c.height = 128;
            const ctx = c.getContext('2d');
            const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 60);
            grad.addColorStop(0, 'rgba(0,0,0,0.65)');
            grad.addColorStop(0.5, 'rgba(0,0,0,0.2)');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 128, 128);
            return c;
        }

        function createRoundedBoxGeometry(width, height, depth, radius, smoothness) {
            const shape = new THREE.Shape();
            const eps = 0.00001;
            const radius0 = radius - eps;
            shape.absarc(-width / 2 + radius0, -height / 2 + radius0, radius0, Math.PI, Math.PI * 1.5, true);
            shape.absarc(width / 2 - radius0, -height / 2 + radius0, radius0, Math.PI * 1.5, 0, true);
            shape.absarc(width / 2 - radius0, height / 2 - radius0, radius0, 0, Math.PI * 0.5, true);
            shape.absarc(-width / 2 + radius0, height / 2 - radius0, radius0, Math.PI * 0.5, Math.PI, true);

            const extrudeSettings = {
                depth: depth - radius * 2,
                bevelEnabled: true,
                bevelSegments: smoothness,
                steps: 1,
                bevelSize: radius,
                bevelThickness: radius,
                curveSegments: smoothness
            };
            const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
            geometry.center();
            return geometry;
        }

        // Bounding Box Calculation & Dynamic Camera Frustum Fitting (~28% padding to prevent clipping)
        function fitPhoneToCamera() {
            if (!phoneGroup || !camera || !container) return;

            const w = container.clientWidth;
            const h = container.clientHeight;
            if (w === 0 || h === 0) return;

            phoneGroup.position.set(0, 0, 0);

            const phoneWidth = 2.5;  // width including camera island / buttons
            const phoneHeight = 4.5; // height
            const fovRad = (camera.fov * Math.PI) / 180;
            const aspect = w / h;

            const fitHeightDistance = (phoneHeight / 2) / Math.tan(fovRad / 2);
            const fitWidthDistance = (phoneWidth / 2) / (Math.tan(fovRad / 2) * aspect);
            const maxDistance = Math.max(fitHeightDistance, fitWidthDistance);

            // Add 28% padding so phone occupies 65-72% stage height comfortably without clipping
            const cameraZ = maxDistance * 1.28;
            camera.position.set(0, 0, Math.max(8.5, cameraZ));
            camera.lookAt(0, 0, 0);

            camera.aspect = aspect;
            camera.updateProjectionMatrix();
        }

        // Guaranteed Final State Applier
        function applyTelecomViewerFinalState() {
            if (!phoneGroup) return;

            sequenceCompleted = true;
            isAnimatingReveal = false;
            phoneGroup.visible = true;
            phoneGroup.scale.set(1, 1, 1);
            if (cameraIslandGroup) cameraIslandGroup.scale.set(1, 1, 1);
            if (buttonsGroup) buttonsGroup.scale.set(1, 1, 1);
            if (bottomDetailsGroup) bottomDetailsGroup.scale.set(1, 1, 1);

            targetRotationY = DEFAULT_ROT_Y;
            targetRotationX = DEFAULT_ROT_X;
            currentRotationY = DEFAULT_ROT_Y;
            currentRotationX = DEFAULT_ROT_X;

            phoneGroup.rotation.y = DEFAULT_ROT_Y;
            phoneGroup.rotation.x = DEFAULT_ROT_X;

            if (controlsCard) controlsCard.style.opacity = '1';

            fitPhoneToCamera();
            requestRender();
        }

        function triggerRevealSequence() {
            if (sequenceCompleted) {
                applyTelecomViewerFinalState();
                return;
            }
            if (revealSequenceStarted || isReducedMotion) {
                applyTelecomViewerFinalState();
                return;
            }
            revealSequenceStarted = true;
            isAnimatingReveal = true;
            revealProgress = 0;
            requestRender();
        }

        // IntersectionObserver for Section Entry
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    setupScene();
                    triggerRevealSequence();
                    requestRender();
                }
            });
        }, { threshold: 0.1 });

        observer.observe(container);

        // ResizeObserver for Container Layout Resizing
        if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(() => {
                const w = container.clientWidth;
                const h = container.clientHeight;
                if (w === 0 || h === 0) return;

                isMobile = window.innerWidth <= 768;
                if (renderer && camera) {
                    renderer.setSize(w, h, false);
                    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
                    fitPhoneToCamera();
                    requestRender();
                }
            });
            resizeObserver.observe(container);
        }

        // Pointer Drag Interactions
        function onPointerDown(e) {
            isDragging = true;
            previousMouseX = e.clientX;
            previousMouseY = e.clientY;
        }

        function onPointerMove(e) {
            if (!isDragging) return;
            const deltaX = e.clientX - previousMouseX;
            const deltaY = e.clientY - previousMouseY;

            targetRotationY += deltaX * 0.008;
            targetRotationX += deltaY * 0.005;

            // Constrain rotation around rear angle
            targetRotationY = Math.max(1.2, Math.min(4.0, targetRotationY));
            targetRotationX = Math.max(-0.5, Math.min(0.5, targetRotationX));

            previousMouseX = e.clientX;
            previousMouseY = e.clientY;
            requestRender();
        }

        function onPointerUp() {
            isDragging = false;
        }

        canvas.addEventListener('mousedown', onPointerDown);
        window.addEventListener('mousemove', onPointerMove);
        window.addEventListener('mouseup', onPointerUp);

        // Touch Drag Handling
        canvas.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                isDragging = true;
                previousTouchX = e.touches[0].clientX;
                previousTouchY = e.touches[0].clientY;
            }
        }, { passive: true });

        canvas.addEventListener('touchmove', (e) => {
            if (!isDragging || e.touches.length !== 1) return;
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const deltaX = touchX - previousTouchX;
            const deltaY = touchY - previousTouchY;

            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                targetRotationY += deltaX * 0.008;
                targetRotationY = Math.max(1.2, Math.min(4.0, targetRotationY));
                previousTouchX = touchX;
                previousTouchY = touchY;
                requestRender();
            }
        }, { passive: true });

        canvas.addEventListener('touchend', () => {
            isDragging = false;
        });

        // Keyboard Controls
        window.addEventListener('keydown', (e) => {
            if (!isVisible) return;
            if (e.key === 'ArrowLeft') {
                targetRotationY -= 0.15;
                targetRotationY = Math.max(1.2, targetRotationY);
                requestRender();
            } else if (e.key === 'ArrowRight') {
                targetRotationY += 0.15;
                targetRotationY = Math.min(4.0, targetRotationY);
                requestRender();
            }
        });

        // Reset View Button
        const resetBtn = document.getElementById('resetPhoneViewBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                targetRotationX = DEFAULT_ROT_X;
                targetRotationY = DEFAULT_ROT_Y;
                requestRender();
            });
        }

        // Restrained HTML Finish Buttons
        const finishBtns = document.querySelectorAll('.finish-btn');
        finishBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const finishKey = btn.getAttribute('data-finish');
                if (finishColors[finishKey] !== undefined && backMaterial) {
                    finishBtns.forEach(b => {
                        b.classList.remove('active');
                        b.setAttribute('aria-checked', 'false');
                    });
                    btn.classList.add('active');
                    btn.setAttribute('aria-checked', 'true');
                    backMaterial.color.setHex(finishColors[finishKey]);
                    requestRender();
                }
            });
        });

        function renderFrame() {
            if (!isVisible || !renderer || !scene || !camera || !phoneGroup) {
                isLooping = false;
                return;
            }

            if (isAnimatingReveal) {
                revealProgress += 0.03; // smooth reveal transition
                if (revealProgress >= 1) {
                    revealProgress = 1;
                    isAnimatingReveal = false;
                    sequenceCompleted = true;
                }

                // Step 1 & 2: Depth expands (0.02 -> 1.0)
                const depthEase = 1 - Math.pow(1 - revealProgress, 2);
                const depthScaleZ = 0.02 + 0.98 * depthEase;

                // Step 3: Details assemble
                const detailEase = Math.max(0, (revealProgress - 0.2) / 0.8);
                const detailScale = 1 - Math.pow(1 - detailEase, 2);

                // Step 4: Rotates into readable rear 3/4 pose (~150deg Y)
                const rotEase = Math.max(0, (revealProgress - 0.3) / 0.7);
                const easeRot = 1 - Math.pow(1 - rotEase, 3);
                targetRotationY = Math.PI + (DEFAULT_ROT_Y - Math.PI) * easeRot;
                targetRotationX = DEFAULT_ROT_X * easeRot;

                if (revealProgress > 0.7 && controlsCard) {
                    controlsCard.style.opacity = '1';
                }

                phoneGroup.scale.set(1, 1, depthScaleZ);
                if (cameraIslandGroup) cameraIslandGroup.scale.set(detailScale, detailScale, detailScale);
                if (buttonsGroup) buttonsGroup.scale.set(detailScale, detailScale, detailScale);
                if (bottomDetailsGroup) bottomDetailsGroup.scale.set(detailScale, detailScale, detailScale);
            }

            currentRotationY += (targetRotationY - currentRotationY) * 0.12;
            currentRotationX += (targetRotationX - currentRotationX) * 0.12;

            phoneGroup.rotation.y = currentRotationY;
            phoneGroup.rotation.x = currentRotationX;

            renderer.render(scene, camera);

            const isLerping = Math.abs(targetRotationY - currentRotationY) > 0.0005 || Math.abs(targetRotationX - currentRotationX) > 0.0005;
            if (isAnimatingReveal || isDragging || isLerping) {
                requestAnimationFrame(renderFrame);
            } else {
                isLooping = false;
            }
        }

        function requestRender() {
            if (!isLooping) {
                isLooping = true;
                requestAnimationFrame(renderFrame);
            }
        }
    }

    initTelecomPhoneViewer();

    // -------------------------------------------------------------
    // Project 03: Automated Vertical Video / Reel Generator (Render Desk)
    // -------------------------------------------------------------
    // -------------------------------------------------------------
    // Project 03: Automated Vertical Video / Reel Generator (Media Processing Console)
    // -------------------------------------------------------------
    function initReelRenderDesk() {
        const canvas = document.getElementById('reelCanvas');
        const fallback = document.getElementById('reelStaticFallback');
        const container = document.querySelector('.reel-stage-container');
        const replayBtn = document.getElementById('replayProcessBtn');
        const stepItems = document.querySelectorAll('.narrative-step');
        if (!canvas || !container || typeof THREE === 'undefined') return;

        const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let isMobile = window.innerWidth <= 768;

        let renderer, scene, camera, deskGroup;
        let isInitialized = false;
        let isVisible = false;
        let isLooping = false;
        let resizeObserver = null;

        // Animation state variables
        let animProgress = isReducedMotion ? 4.0 : 0;
        let animationPlayedOnce = false;

        // Visual components
        let consoleBase, leftTrim, rightTrim, guideRail1, guideRail2;
        let mainScreenGroup, reactionScreenGroup, engineGroup, outputDisplayGroup;
        let cropGuidesGroup, playhead, renderProgressMesh, renderHeadMesh;
        let sourceTexture1, sourceTexture2, outputTexture, audioTexture;
        let outputScreenMaterial, mainScreenMaterial, reactionScreenMaterial;

        const colors = {
            oxideOrange: 0xD45F38,
            matteGraphite: 0x242424,
            brushedAluminium: 0xC8CBCB,
            darkGlass: 0x141416,
            lightPaper: 0xF1EFE8,
            mutedGrey: 0x5A6B7C
        };

        // Helper for rounded box geometry using standard ExtrudeGeometry
        function createRoundedBoxGeometry(width, height, depth, radius, smoothness) {
            const r = Math.min(radius, width / 2 - 0.001, height / 2 - 0.001, depth / 2 - 0.001);
            const shape = new THREE.Shape();
            const w2 = width / 2 - r;
            const h2 = height / 2 - r;
            shape.absarc(-w2, -h2, r, Math.PI, Math.PI * 1.5, true);
            shape.absarc(w2, -h2, r, Math.PI * 1.5, 0, true);
            shape.absarc(w2, h2, r, 0, Math.PI * 0.5, true);
            shape.absarc(-w2, h2, r, Math.PI * 0.5, Math.PI, true);

            const extrudeSettings = {
                depth: depth - r * 2,
                bevelEnabled: true,
                bevelSegments: smoothness,
                steps: 1,
                bevelSize: r,
                bevelThickness: r,
                curveSegments: smoothness
            };
            const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
            geometry.center();
            return geometry;
        }

        // Create canvas textures procedurally with high-resolution labels and editorial layouts
        function createProceduralTextures() {
            // 1. Main Input Screen Texture (Landscape 16:9 - 512x288)
            const c1 = document.createElement('canvas');
            c1.width = 512;
            c1.height = 288;
            const ctx1 = c1.getContext('2d');
            
            // Dark glass background
            ctx1.fillStyle = '#141416';
            ctx1.fillRect(0, 0, 512, 288);
            
            // Header bar
            ctx1.fillStyle = '#242424';
            ctx1.fillRect(0, 0, 512, 44);
            ctx1.fillStyle = '#F1EFE8';
            ctx1.font = '600 18px sans-serif';
            ctx1.fillText('SOURCE_A // MAIN INPUT', 20, 28);
            ctx1.fillStyle = '#D45F38';
            ctx1.font = '600 14px monospace';
            ctx1.fillText('1080p 24FPS', 390, 28);

            // Three keyframe thumbnail panels
            // Panel 1: Warm paper with oxide orange accent
            ctx1.fillStyle = '#F1EFE8';
            ctx1.fillRect(20, 60, 144, 180);
            ctx1.fillStyle = '#D45F38';
            ctx1.fillRect(32, 72, 120, 110);
            ctx1.fillStyle = '#242424';
            ctx1.fillRect(32, 192, 80, 14);

            // Panel 2: Graphite with blue-grey accent
            ctx1.fillStyle = '#242424';
            ctx1.fillRect(184, 60, 144, 180);
            ctx1.fillStyle = '#5A6B7C';
            ctx1.fillRect(196, 72, 120, 110);
            ctx1.fillStyle = '#F1EFE8';
            ctx1.fillRect(196, 192, 90, 14);

            // Panel 3: Oxide orange accent composition
            ctx1.fillStyle = '#5A6B7C';
            ctx1.fillRect(348, 60, 144, 180);
            ctx1.fillStyle = '#F1EFE8';
            ctx1.fillRect(360, 72, 120, 110);
            ctx1.fillStyle = '#D45F38';
            ctx1.fillRect(360, 192, 70, 14);

            // High-resolution badge: MAIN
            ctx1.fillStyle = '#D45F38';
            ctx1.fillRect(20, 252, 70, 24);
            ctx1.fillStyle = '#F1EFE8';
            ctx1.font = 'bold 14px sans-serif';
            ctx1.fillText('MAIN', 36, 269);

            sourceTexture1 = new THREE.CanvasTexture(c1);
            sourceTexture1.colorSpace = THREE.SRGBColorSpace;

            // 2. Reaction Input Screen Texture (Landscape 16:9 - 512x288)
            const c2 = document.createElement('canvas');
            c2.width = 512;
            c2.height = 288;
            const ctx2 = c2.getContext('2d');

            ctx2.fillStyle = '#242424';
            ctx2.fillRect(0, 0, 512, 288);

            // Header bar
            ctx2.fillStyle = '#C8CBCB';
            ctx2.fillRect(0, 0, 512, 44);
            ctx2.fillStyle = '#242424';
            ctx2.font = '600 18px sans-serif';
            ctx2.fillText('SOURCE_B // REACTION INPUT', 20, 28);
            ctx2.fillStyle = '#D45F38';
            ctx2.font = '600 14px monospace';
            ctx2.fillText('AUDIO ACTIVE', 380, 28);

            // Central face camera circle reticle
            ctx2.fillStyle = '#141416';
            ctx2.fillRect(20, 60, 300, 180);
            
            ctx2.strokeStyle = '#D45F38';
            ctx2.lineWidth = 4;
            ctx2.beginPath();
            ctx2.arc(170, 150, 65, 0, Math.PI * 2);
            ctx2.stroke();

            // Target crosshair lines
            ctx2.strokeStyle = '#5A6B7C';
            ctx2.lineWidth = 2;
            ctx2.beginPath();
            ctx2.moveTo(170, 75); ctx2.lineTo(170, 225);
            ctx2.moveTo(95, 150); ctx2.lineTo(245, 150);
            ctx2.stroke();

            // Reaction waveform sidebar
            ctx2.fillStyle = '#141416';
            ctx2.fillRect(340, 60, 152, 180);
            ctx2.fillStyle = '#D45F38';
            for (let i = 0; i < 8; i++) {
                const h = 20 + Math.sin(i * 1.2) * 15 + (i % 2) * 25;
                ctx2.fillRect(355 + i * 16, 150 - h, 10, h * 2);
            }

            // High-resolution badge: REACTION
            ctx2.fillStyle = '#C8CBCB';
            ctx2.fillRect(20, 252, 100, 24);
            ctx2.fillStyle = '#242424';
            ctx2.font = 'bold 14px sans-serif';
            ctx2.fillText('REACTION', 30, 269);

            sourceTexture2 = new THREE.CanvasTexture(c2);
            sourceTexture2.colorSpace = THREE.SRGBColorSpace;

            // 3. Dominant 9:16 Output Display Texture (288x512)
            const cOut = document.createElement('canvas');
            cOut.width = 288;
            cOut.height = 512;
            const ctxOut = cOut.getContext('2d');

            // Dark glass base
            ctxOut.fillStyle = '#141416';
            ctxOut.fillRect(0, 0, 288, 512);

            // Header info
            ctxOut.fillStyle = '#242424';
            ctxOut.fillRect(0, 0, 288, 40);
            ctxOut.fillStyle = '#D45F38';
            ctxOut.font = 'bold 15px sans-serif';
            ctxOut.fillText('9:16 COMPOSITOR', 16, 26);
            ctxOut.fillStyle = '#C8CBCB';
            ctxOut.font = '12px monospace';
            ctxOut.fillText('1080x1920', 195, 26);

            // Top region: Main Video Composition (60% area)
            ctxOut.fillStyle = '#F1EFE8';
            ctxOut.fillRect(16, 52, 256, 260);
            ctxOut.fillStyle = '#D45F38';
            ctxOut.fillRect(28, 64, 232, 210);

            // Framing reticle markers on main region
            ctxOut.strokeStyle = '#F1EFE8';
            ctxOut.lineWidth = 2;
            ctxOut.strokeRect(36, 72, 216, 194);

            // Center Separation timeline strip
            ctxOut.fillStyle = '#D45F38';
            ctxOut.fillRect(16, 320, 256, 6);

            // Bottom region: Reaction Video PIP Overlay (35% area)
            ctxOut.fillStyle = '#242424';
            ctxOut.fillRect(16, 334, 256, 130);
            
            // Reaction circle PIP
            ctxOut.strokeStyle = '#D45F38';
            ctxOut.lineWidth = 3;
            ctxOut.beginPath();
            ctxOut.arc(144, 399, 42, 0, Math.PI * 2);
            ctxOut.stroke();
            ctxOut.fillStyle = '#5A6B7C';
            ctxOut.beginPath();
            ctxOut.arc(144, 399, 38, 0, Math.PI * 2);
            ctxOut.fill();

            // Bottom label & progress zone
            ctxOut.fillStyle = '#242424';
            ctxOut.fillRect(0, 472, 288, 40);
            ctxOut.fillStyle = '#F1EFE8';
            ctxOut.font = 'bold 14px sans-serif';
            ctxOut.fillText('9:16 OUTPUT', 16, 496);
            ctxOut.fillStyle = '#D45F38';
            ctxOut.font = '12px monospace';
            ctxOut.fillText('RENDER 100%', 186, 496);

            outputTexture = new THREE.CanvasTexture(cOut);
            outputTexture.colorSpace = THREE.SRGBColorSpace;

            // 4. Audio Waveform Panel Texture (Dual Channel Tracks: VOICE & MUSIC - 1024x256)
            const cAud = document.createElement('canvas');
            cAud.width = 1024;
            cAud.height = 256;
            const ctxAud = cAud.getContext('2d');

            // Dark media console background with grid lines
            ctxAud.fillStyle = '#18181A';
            ctxAud.fillRect(0, 0, 1024, 256);

            // Grid lines
            ctxAud.strokeStyle = 'rgba(255, 255, 255, 0.06)';
            ctxAud.lineWidth = 1;
            for (let y = 0; y < 256; y += 32) {
                ctxAud.beginPath();
                ctxAud.moveTo(0, y); ctxAud.lineTo(1024, y);
                ctxAud.stroke();
            }
            for (let x = 0; x < 1024; x += 64) {
                ctxAud.beginPath();
                ctxAud.moveTo(x, 0); ctxAud.lineTo(x, 256);
                ctxAud.stroke();
            }

            // Track 1: VOICE (Top Track)
            ctxAud.fillStyle = '#C8CBCB';
            ctxAud.font = 'bold 20px monospace';
            ctxAud.fillText('VOICE', 24, 52);

            ctxAud.fillStyle = '#F1EFE8';
            for (let x = 150; x < 1000; x += 8) {
                const val = Math.sin(x * 0.04) * 0.5 + Math.cos(x * 0.1) * 0.5;
                const h = 12 + Math.abs(val) * 38;
                ctxAud.fillRect(x, 60 - h, 5, h * 2);
            }

            // Track Separator Line
            ctxAud.fillStyle = '#333336';
            ctxAud.fillRect(20, 126, 984, 4);

            // Track 2: MUSIC (Bottom Track - with visible volume ducking in middle region!)
            ctxAud.fillStyle = '#D45F38';
            ctxAud.font = 'bold 20px monospace';
            ctxAud.fillText('MUSIC', 24, 182);

            for (let x = 150; x < 1000; x += 8) {
                // Ducking zone between x = 360 and x = 780
                let duckingMultiplier = 1.0;
                if (x >= 360 && x <= 780) {
                    const edgeDist = Math.min(x - 360, 780 - x);
                    const t = Math.min(1.0, edgeDist / 60.0);
                    duckingMultiplier = 1.0 - (0.75 * t); // drops to 25% amplitude!
                }
                const val = Math.sin(x * 0.08) * 0.6 + Math.sin(x * 0.02) * 0.4;
                const h = 10 + Math.abs(val) * 42 * duckingMultiplier;
                
                ctxAud.fillStyle = (x >= 360 && x <= 780) ? '#A04528' : '#D45F38';
                ctxAud.fillRect(x, 190 - h, 5, h * 2);
            }

            // DB Scale Markers
            ctxAud.fillStyle = '#66666A';
            ctxAud.font = '12px monospace';
            ctxAud.fillText('0dB', 960, 24);
            ctxAud.fillText('-18dB [DUCKED]', 380, 240);

            audioTexture = new THREE.CanvasTexture(cAud);
            audioTexture.colorSpace = THREE.SRGBColorSpace;
        }

        function setupScene() {
            if (isInitialized) return;

            const width = container.clientWidth || 500;
            const height = container.clientHeight || 480;
            if (width === 0 || height === 0) return;

            createProceduralTextures();

            try {
                renderer = new THREE.WebGLRenderer({
                    canvas: canvas,
                    antialias: true,
                    alpha: true,
                    preserveDrawingBuffer: true,
                    powerPreference: 'high-performance'
                });
                renderer.setSize(width, height, false);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
                renderer.shadowMap.enabled = true;
                renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                
                // Color space & Tone Mapping setup
                renderer.outputColorSpace = THREE.SRGBColorSpace;
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.05;
            } catch (e) {
                if (fallback) fallback.style.display = 'flex';
                if (canvas) canvas.style.display = 'none';
                return;
            }

            scene = new THREE.Scene();

            // Perspective Camera (FOV 32)
            camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);

            // Three-light Studio Setup
            // 1. Key Light (large soft light from upper front-left)
            const keyLight = new THREE.DirectionalLight(0xFFFDF9, 1.35);
            keyLight.position.set(5, 8, 6);
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.width = isMobile ? 512 : 1024;
            keyLight.shadow.mapSize.height = isMobile ? 512 : 1024;
            keyLight.shadow.bias = -0.0004;
            scene.add(keyLight);

            // 2. Fill Light (weaker light from opposite side)
            const fillLight = new THREE.DirectionalLight(0xC8CBCB, 0.45);
            fillLight.position.set(-6, 2, -3);
            scene.add(fillLight);

            // 3. Warm Rim Light (behind 9:16 output display)
            const rimLight = new THREE.DirectionalLight(0xD45F38, 0.65);
            rimLight.position.set(3, 4, -5);
            scene.add(rimLight);

            // 4. Ambient Fill
            const ambientLight = new THREE.AmbientLight(0xF4F4F6, 0.5);
            scene.add(ambientLight);

            deskGroup = new THREE.Group();

            // Shared Standard Materials
            const matteGraphiteMat = new THREE.MeshStandardMaterial({
                color: colors.matteGraphite,
                roughness: 0.85,
                metalness: 0.15
            });

            const brushedAluminiumMat = new THREE.MeshStandardMaterial({
                color: colors.brushedAluminium,
                metalness: 0.75,
                roughness: 0.3
            });

            const oxideOrangeMat = new THREE.MeshStandardMaterial({
                color: colors.oxideOrange,
                roughness: 0.35,
                metalness: 0.2,
                emissive: colors.oxideOrange,
                emissiveIntensity: 0.3
            });

            // 1. Compact Grounded Base (Studio console base: W 8.5, D 3.2, H 0.25)
            const baseGeo = createRoundedBoxGeometry(8.5, 0.25, 3.2, 0.05, 3);
            consoleBase = new THREE.Mesh(baseGeo, matteGraphiteMat);
            consoleBase.position.set(0, -0.6, 0);
            consoleBase.receiveShadow = true;
            consoleBase.castShadow = true;
            deskGroup.add(consoleBase);

            // Brushed-aluminium Edge Trims & Details
            const trimGeo = createRoundedBoxGeometry(0.08, 0.27, 3.24, 0.02, 2);
            leftTrim = new THREE.Mesh(trimGeo, brushedAluminiumMat);
            leftTrim.position.set(-4.26, -0.6, 0);
            rightTrim = leftTrim.clone();
            rightTrim.position.set(4.26, -0.6, 0);
            deskGroup.add(leftTrim, rightTrim);

            // Recessed Guide Channels for Source Screens
            const railGeo = new THREE.BoxGeometry(2.8, 0.03, 0.18);
            const railMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.6 });
            guideRail1 = new THREE.Mesh(railGeo, railMat);
            guideRail1.position.set(-2.2, -0.47, -0.55);
            guideRail2 = guideRail1.clone();
            guideRail2.position.set(-2.2, -0.47, 0.55);
            deskGroup.add(guideRail1, guideRail2);

            // 2. Two Recognisable Input Screens (Left Side)
            // A. Main Input Screen (Landscape 16:9 frame)
            mainScreenGroup = new THREE.Group();
            mainScreenGroup.position.set(-3.5, 0.12, -0.55);

            const mainFrameGeo = createRoundedBoxGeometry(1.64, 0.98, 0.08, 0.03, 2);
            const mainFrame = new THREE.Mesh(mainFrameGeo, brushedAluminiumMat);
            mainFrame.castShadow = true;
            mainScreenGroup.add(mainFrame);

            const mainScreenGeo = new THREE.PlaneGeometry(1.54, 0.88);
            mainScreenMaterial = new THREE.MeshStandardMaterial({
                map: sourceTexture1,
                roughness: 0.2,
                metalness: 0.15
            });
            const mainScreen = new THREE.Mesh(mainScreenGeo, mainScreenMaterial);
            mainScreen.position.set(0, 0, 0.045);
            mainScreenGroup.add(mainScreen);

            // Mounting arm connecting to base guide rail
            const mountGeo = new THREE.BoxGeometry(0.1, 0.52, 0.1);
            const mount1 = new THREE.Mesh(mountGeo, brushedAluminiumMat);
            mount1.position.set(0, -0.5, 0);
            mainScreenGroup.add(mount1);

            const shoe1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.22), matteGraphiteMat);
            shoe1.position.set(0, -0.74, 0);
            mainScreenGroup.add(shoe1);

            mainScreenGroup.rotation.x = -0.12;
            mainScreenGroup.rotation.y = 0.12;
            deskGroup.add(mainScreenGroup);

            // B. Reaction Input Screen (Slightly smaller landscape frame)
            reactionScreenGroup = new THREE.Group();
            reactionScreenGroup.position.set(-3.5, -0.04, 0.55);

            const reactFrameGeo = createRoundedBoxGeometry(1.32, 0.8, 0.08, 0.03, 2);
            const reactFrame = new THREE.Mesh(reactFrameGeo, brushedAluminiumMat);
            reactFrame.castShadow = true;
            reactionScreenGroup.add(reactFrame);

            const reactScreenGeo = new THREE.PlaneGeometry(1.24, 0.72);
            reactionScreenMaterial = new THREE.MeshStandardMaterial({
                map: sourceTexture2,
                roughness: 0.2,
                metalness: 0.15
            });
            const reactScreen = new THREE.Mesh(reactScreenGeo, reactionScreenMaterial);
            reactScreen.position.set(0, 0, 0.045);
            reactionScreenGroup.add(reactScreen);

            const mount2 = new THREE.Mesh(mountGeo, brushedAluminiumMat);
            mount2.position.set(0, -0.42, 0);
            reactionScreenGroup.add(mount2);

            const shoe2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.22), matteGraphiteMat);
            shoe2.position.set(0, -0.66, 0);
            reactionScreenGroup.add(shoe2);

            reactionScreenGroup.rotation.x = -0.12;
            reactionScreenGroup.rotation.y = -0.10;
            deskGroup.add(reactionScreenGroup);

            // 3. Central Composition Engine (FFmpeg-inspired Processing Unit)
            engineGroup = new THREE.Group();
            engineGroup.position.set(0.1, -0.08, 0);

            // Graphite main housing with bevelled edges
            const houseGeo = createRoundedBoxGeometry(1.8, 1.05, 2.4, 0.04, 3);
            const houseMesh = new THREE.Mesh(houseGeo, matteGraphiteMat);
            houseMesh.castShadow = true;
            houseMesh.receiveShadow = true;
            engineGroup.add(houseMesh);

            // Layered Brushed Aluminium Top Plate
            const plateGeo = createRoundedBoxGeometry(1.84, 0.04, 2.44, 0.02, 2);
            const plateMesh = new THREE.Mesh(plateGeo, brushedAluminiumMat);
            plateMesh.position.set(0, 0.54, 0);
            engineGroup.add(plateMesh);

            // Glowing Oxide-Orange Processing Strip
            const stripeGeo = new THREE.BoxGeometry(1.86, 0.05, 0.14);
            const stripeMesh = new THREE.Mesh(stripeGeo, oxideOrangeMat);
            stripeMesh.position.set(0, 0.12, 0);
            engineGroup.add(stripeMesh);

            // Visible Input Slots on left face
            const slotGeo = new THREE.BoxGeometry(0.04, 0.55, 0.75);
            const slotMat = new THREE.MeshStandardMaterial({ color: 0x101012, roughness: 0.6 });
            const slot1 = new THREE.Mesh(slotGeo, slotMat);
            slot1.position.set(-0.91, 0.02, -0.55);
            const slot2 = slot1.clone();
            slot2.position.set(-0.91, 0.02, 0.55);
            engineGroup.add(slot1, slot2);

            // Output Coupling Bridge to 9:16 Display
            const bridgeGeo = new THREE.BoxGeometry(0.6, 0.35, 0.6);
            const bridgeMesh = new THREE.Mesh(bridgeGeo, brushedAluminiumMat);
            bridgeMesh.position.set(1.1, -0.1, 0);
            engineGroup.add(bridgeMesh);

            deskGroup.add(engineGroup);

            // 4. Dominant 9:16 Output Display (Large Portrait Visual Focus)
            outputDisplayGroup = new THREE.Group();
            outputDisplayGroup.position.set(2.4, 0.8, 0.0);

            // Outer Brushed Metal Frame (Exact 9:16 proportion: screen 1.8 x 3.2)
            const outFrameGeo = createRoundedBoxGeometry(1.94, 3.34, 0.12, 0.05, 3);
            const outFrameMesh = new THREE.Mesh(outFrameGeo, brushedAluminiumMat);
            outFrameMesh.castShadow = true;
            outputDisplayGroup.add(outFrameMesh);

            // Screen surface (dark glass with emissive mapping support)
            const outScreenGeo = new THREE.PlaneGeometry(1.8, 3.2);
            outputScreenMaterial = new THREE.MeshStandardMaterial({
                map: outputTexture,
                roughness: 0.15,
                metalness: 0.25,
                emissive: 0x333333,
                emissiveIntensity: 0.2
            });
            const outScreenMesh = new THREE.Mesh(outScreenGeo, outputScreenMaterial);
            outScreenMesh.position.set(0, 0, 0.065);
            outputDisplayGroup.add(outScreenMesh);

            // Render Progress Line at bottom of 9:16 frame
            const progressBgGeo = new THREE.BoxGeometry(1.8, 0.04, 0.02);
            const progressBgMat = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.5 });
            const progressBg = new THREE.Mesh(progressBgGeo, progressBgMat);
            progressBg.position.set(0, -1.62, 0.07);
            outputDisplayGroup.add(progressBg);

            const progressLineGeo = new THREE.BoxGeometry(1.8, 0.04, 0.025);
            renderProgressMesh = new THREE.Mesh(progressLineGeo, oxideOrangeMat);
            renderProgressMesh.position.set(0, -1.62, 0.072);
            renderProgressMesh.scale.x = 0.001; // initially 0%
            outputDisplayGroup.add(renderProgressMesh);

            const renderHeadGeo = new THREE.BoxGeometry(0.06, 0.08, 0.03);
            renderHeadMesh = new THREE.Mesh(renderHeadGeo, oxideOrangeMat);
            renderHeadMesh.position.set(-0.9, -1.62, 0.075);
            outputDisplayGroup.add(renderHeadMesh);

            // Pedestal Support Struts connected to console base
            const strutGeo = new THREE.BoxGeometry(0.2, 1.35, 0.2);
            const strutL = new THREE.Mesh(strutGeo, brushedAluminiumMat);
            strutL.position.set(-0.45, -1.82, -0.05);
            strutL.rotation.z = -0.05;
            const strutR = strutL.clone();
            strutR.position.set(0.45, -1.82, -0.05);
            strutR.rotation.z = 0.05;
            outputDisplayGroup.add(strutL, strutR);

            outputDisplayGroup.rotation.y = -0.22;
            outputDisplayGroup.rotation.x = -0.04;
            deskGroup.add(outputDisplayGroup);

            // 5. Audio-Ducking Waveform Panel (Front Console Face)
            const audioPanelGeo = new THREE.BoxGeometry(3.4, 0.22, 0.02);
            const audioPanelMat = new THREE.MeshStandardMaterial({ map: audioTexture, roughness: 0.5 });
            const audioPanel = new THREE.Mesh(audioPanelGeo, audioPanelMat);
            audioPanel.position.set(0, -0.6, 1.61);
            deskGroup.add(audioPanel);

            // Playhead indicator pin on audio track
            const playheadGeo = new THREE.BoxGeometry(0.04, 0.26, 0.04);
            playhead = new THREE.Mesh(playheadGeo, oxideOrangeMat);
            playhead.position.set(-1.5, -0.6, 1.63);
            playhead.visible = false;
            deskGroup.add(playhead);

            // 6. Crop Corner Guides (4 L-shaped brackets around central aperture)
            cropGuidesGroup = new THREE.Group();
            cropGuidesGroup.position.set(0.1, 0.48, 0.1);
            cropGuidesGroup.scale.set(1.2, 1.2, 1.2);
            for (let i = 0; i < 4; i++) {
                const signX = (i % 2 === 0) ? -1 : 1;
                const signY = (i < 2) ? -1 : 1;
                
                const bracketH = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.04, 0.04), oxideOrangeMat);
                const bracketV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.04), oxideOrangeMat);
                
                bracketH.position.set(signX * 0.65, signY * 0.45, 0);
                bracketV.position.set(signX * 0.65, signY * 0.45, 0);
                
                cropGuidesGroup.add(bracketH, bracketV);
            }
            deskGroup.add(cropGuidesGroup);

            // 7. Soft Ground Contact Shadow Disc
            const shadowGeo = new THREE.PlaneGeometry(9.2, 3.8);
            const shadowCanvas = createShadowTexture();
            const shadowMap = new THREE.CanvasTexture(shadowCanvas);
            const shadowMat = new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, opacity: 0.4 });
            const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
            shadowMesh.position.set(0, -0.74, 0);
            shadowMesh.rotation.x = -Math.PI / 2;
            scene.add(shadowMesh);

            scene.add(deskGroup);
            isInitialized = true;

            fitMachineToCamera();

            if (isReducedMotion) {
                applyFinalSettledState();
            }
        }

        function createShadowTexture() {
            const c = document.createElement('canvas');
            c.width = 256;
            c.height = 64;
            const ctx = c.getContext('2d');
            const grad = ctx.createRadialGradient(128, 32, 0, 128, 32, 120);
            grad.addColorStop(0, 'rgba(0,0,0,0.55)');
            grad.addColorStop(0.5, 'rgba(0,0,0,0.2)');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 256, 64);
            return c;
        }

        // Dynamic Bounding Box Camera Fitting (10-12% padding, Product-photography perspective)
        function fitMachineToCamera() {
            if (!deskGroup || !camera || !container) return;

            const w = container.clientWidth;
            const h = container.clientHeight;
            if (w === 0 || h === 0) return;

            deskGroup.position.set(0, 0, 0);

            const bbox = new THREE.Box3().setFromObject(deskGroup);
            const center = new THREE.Vector3();
            bbox.getCenter(center);
            const size = new THREE.Vector3();
            bbox.getSize(size);

            const maxDim = Math.max(size.x, size.y, size.z);
            const fovRad = (camera.fov * Math.PI) / 180;
            const aspect = w / h;

            let fitDistance = maxDim / (2 * Math.tan(fovRad / 2));
            if (aspect < 1.0) {
                // Adjust distance on mobile portrait view so tall 9:16 display is not clipped
                fitDistance = fitDistance / (aspect * 0.9);
            }

            // 11% safe padding so model occupies 80-85% canvas width and 65-75% canvas height
            const cameraDistance = fitDistance * 1.11;

            // Product-photography camera placement (three-quarter view)
            camera.position.set(cameraDistance * 0.45, cameraDistance * 0.38, cameraDistance * 0.82);
            camera.lookAt(0, -0.15, 0);

            camera.aspect = aspect;
            camera.updateProjectionMatrix();
        }

        // Guaranteed Final Settled State
        function applyFinalSettledState() {
            animProgress = 4.0;
            animationPlayedOnce = true;

            if (mainScreenGroup) {
                mainScreenGroup.position.set(-0.85, 0.12, -0.55);
            }
            if (reactionScreenGroup) {
                reactionScreenGroup.position.set(-0.85, -0.04, 0.55);
            }
            if (cropGuidesGroup) {
                cropGuidesGroup.scale.set(0, 0, 0); // retracted
            }
            if (playhead) {
                playhead.visible = true;
                playhead.position.set(1.5, -0.6, 1.63);
            }
            if (renderProgressMesh && renderHeadMesh) {
                renderProgressMesh.scale.x = 1.0;
                renderProgressMesh.position.x = 0;
                renderHeadMesh.position.x = 0.9;
            }
            if (outputDisplayGroup) {
                outputDisplayGroup.position.set(2.4, 0.8, 0.22); // moves slightly forward
            }
            if (outputScreenMaterial) {
                outputScreenMaterial.emissive.setHex(0xffffff);
                outputScreenMaterial.emissiveIntensity = 0.85; // fully illuminated
            }

            updateNarrativeStep(5);
            fitMachineToCamera();
            requestRender();
        }

        function updateNarrativeStep(stepIndex) {
            stepItems.forEach((li, idx) => {
                if (idx === stepIndex) {
                    li.classList.add('active');
                } else {
                    li.classList.remove('active');
                }
            });
        }

        // IntersectionObserver
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    setupScene();
                    if (!animationPlayedOnce && !isReducedMotion) {
                        animProgress = 0;
                        requestRender();
                    } else {
                        applyFinalSettledState();
                    }
                }
            });
        }, { threshold: 0.1 });

        observer.observe(container);

        // ResizeObserver
        if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(() => {
                const w = container.clientWidth;
                const h = container.clientHeight;
                if (w === 0 || h === 0) return;

                isMobile = window.innerWidth <= 768;
                if (renderer && camera) {
                    renderer.setSize(w, h, false);
                    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
                    fitMachineToCamera();
                    requestRender();
                }
            });
            resizeObserver.observe(container);
        }

        // Replay Button Listener
        if (replayBtn) {
            replayBtn.addEventListener('click', () => {
                animProgress = 0;
                animationPlayedOnce = false;
                if (outputDisplayGroup) outputDisplayGroup.position.set(2.4, 0.8, 0.0);
                if (cropGuidesGroup) cropGuidesGroup.scale.set(1.2, 1.2, 1.2);
                if (renderProgressMesh) renderProgressMesh.scale.x = 0.001;
                if (renderHeadMesh) renderHeadMesh.position.x = -0.9;
                if (outputScreenMaterial) {
                    outputScreenMaterial.emissive.setHex(0x333333);
                    outputScreenMaterial.emissiveIntensity = 0.2;
                }
                requestRender();
            });
        }

        function renderFrame() {
            if (!isVisible || !renderer || !scene || !camera || !deskGroup) {
                isLooping = false;
                return;
            }

            if (animProgress < 4.0 && !isReducedMotion) {
                animProgress += 0.015; // Smooth sequence progress

                // Cubic ease helper
                const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

                // Step 1: Acquire (0.0 to 0.7) - Source screens slide into rails
                if (animProgress >= 0 && animProgress < 0.7) {
                    const t = easeInOut(animProgress / 0.7);
                    mainScreenGroup.position.x = -3.5 + (1.2 * t);
                    reactionScreenGroup.position.x = -3.5 + (1.2 * t);
                    playhead.visible = false;
                    renderProgressMesh.scale.x = 0.001;
                    renderHeadMesh.position.x = -0.9;
                    outputScreenMaterial.emissiveIntensity = 0.15;
                    updateNarrativeStep(0);
                }
                // Step 2: Prepare (0.7 to 1.4) - Screens slide into central engine slots
                else if (animProgress >= 0.7 && animProgress < 1.4) {
                    const t = easeInOut((animProgress - 0.7) / 0.7);
                    mainScreenGroup.position.x = -2.3 + (1.45 * t);
                    reactionScreenGroup.position.x = -2.3 + (1.45 * t);
                    updateNarrativeStep(1);
                }
                // Step 3: Compose (1.4 to 2.0) - Crop guides close around inputs
                else if (animProgress >= 1.4 && animProgress < 2.0) {
                    const t = easeInOut((animProgress - 1.4) / 0.6);
                    mainScreenGroup.position.x = -0.85;
                    reactionScreenGroup.position.x = -0.85;
                    const scaleVal = 1.2 - (0.45 * t);
                    cropGuidesGroup.scale.set(scaleVal, scaleVal, scaleVal);
                    updateNarrativeStep(2);
                }
                // Step 4: Audio Ducking (2.0 to 2.7) - Waveform active, playhead slides
                else if (animProgress >= 2.0 && animProgress < 2.7) {
                    const t = easeInOut((animProgress - 2.0) / 0.7);
                    playhead.visible = true;
                    playhead.position.x = -1.5 + (1.5 * t); // to 0.0
                    cropGuidesGroup.scale.set(0.75, 0.75, 0.75);
                    updateNarrativeStep(3);
                }
                // Step 5: Render (2.7 to 3.4) - Render progress moves 0% to 100%, 9:16 screen brightens
                else if (animProgress >= 2.7 && animProgress < 3.4) {
                    const t = easeInOut((animProgress - 2.7) / 0.7);
                    playhead.visible = true;
                    playhead.position.x = 0.0 + (1.5 * t); // to 1.5
                    
                    renderProgressMesh.scale.x = Math.max(0.001, t);
                    renderProgressMesh.position.x = -0.9 + (0.9 * t);
                    renderHeadMesh.position.x = -0.9 + (1.8 * t);

                    outputScreenMaterial.emissive.setHex(colors.oxideOrange);
                    outputScreenMaterial.emissiveIntensity = 0.2 + 0.6 * t;
                    updateNarrativeStep(4);
                }
                // Step 6: Deliver (3.4 to 4.0) - Crop guides retract, 9:16 display moves forward & settles
                else if (animProgress >= 3.4 && animProgress < 4.0) {
                    const t = easeInOut((animProgress - 3.4) / 0.6);
                    playhead.position.x = 1.5;
                    renderProgressMesh.scale.x = 1.0;
                    renderProgressMesh.position.x = 0;
                    renderHeadMesh.position.x = 0.9;

                    outputScreenMaterial.emissive.setHex(0xffffff);
                    outputScreenMaterial.emissiveIntensity = 0.85;
                    outputDisplayGroup.position.z = 0.0 + (0.22 * t);
                    
                    const retractScale = 0.75 * (1.0 - t);
                    cropGuidesGroup.scale.set(retractScale, retractScale, retractScale);
                    updateNarrativeStep(5);
                }

                requestAnimationFrame(renderFrame);
            } else {
                applyFinalSettledState();
                isLooping = false;
            }

            renderer.render(scene, camera);
        }

        function requestRender() {
            if (!isLooping) {
                isLooping = true;
                requestAnimationFrame(renderFrame);
            }
        }
    }

    initReelRenderDesk();

    // -------------------------------------------------------------
    // Project 04: AI-Powered Thinking Assistant (The Decision Desk)
    // -------------------------------------------------------------
    function initThinkingDecisionDesk() {
        const canvas = document.getElementById('thinkingCanvas');
        const fallback = document.getElementById('thinkingStaticFallback');
        const container = document.querySelector('.thinking-stage-container');
        const approveBtn = document.getElementById('approveThinkingFlowBtn');
        const replayBtn = document.getElementById('replayThinkingFlowBtn');
        const statusEl = document.getElementById('thinkingWorkflowStatus');
        const stepItems = document.querySelectorAll('.thinking-narrative-step');
        if (!canvas || !container || typeof THREE === 'undefined') return;

        const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let isMobile = window.innerWidth <= 768;

        let renderer, scene, camera, deskGroup;
        let isInitialized = false;
        let isVisible = false;
        let isLooping = false;
        let resizeObserver = null;

        // State Machine: 'idle', 'parsing', 'validating', 'awaiting-review', 'approved', 'complete'
        let currentState = 'idle';
        let animProgress = 0.0;
        let userHasApproved = false;

        // 3D Model Components
        let consoleBase, parserTable, schemaGate, brassBarrierGroup, brassDial, plannerLedgerGroup;
        let scoreSegments = [];
        let fragmentGroups = [];
        let fragmentTextures = [];
        let parsePlateMat, schemaGateMat, reviewPlateMat, plannerMat;

        const colors = {
            deepInk: 0x101014,
            matteGraphite: 0x242424,
            warmPaper: 0xF1EFE8,
            mutedLavender: 0xA5A2AE,
            dustyViolet: 0x8875B5,
            warmBrass: 0xC69052,
            brushedAluminium: 0xC8CBCB,
            smokedAcrylic: 0x181820
        };

        // Rounded Box Geometry Helper
        function createRoundedBoxGeometry(width, height, depth, radius, smoothness) {
            const r = Math.min(radius, width / 2 - 0.001, height / 2 - 0.001, depth / 2 - 0.001);
            const shape = new THREE.Shape();
            const w2 = width / 2 - r;
            const h2 = height / 2 - r;
            shape.absarc(-w2, -h2, r, Math.PI, Math.PI * 1.5, true);
            shape.absarc(w2, -h2, r, Math.PI * 1.5, 0, true);
            shape.absarc(w2, h2, r, 0, Math.PI * 0.5, true);
            shape.absarc(-w2, h2, r, Math.PI * 0.5, Math.PI, true);

            const extrudeSettings = {
                depth: depth - r * 2,
                bevelEnabled: true,
                bevelSegments: smoothness,
                steps: 1,
                bevelSize: r,
                bevelThickness: r,
                curveSegments: smoothness
            };
            const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
            geometry.center();
            return geometry;
        }

        // Procedural Textures for Decision Desk
        function createProceduralTextures() {
            const cardData = [
                { label: 'ACTION', text: 'Review project proposal', color: '#8875B5' },
                { label: 'TIME', text: 'Tomorrow 10:00 AM', color: '#C69052' },
                { label: 'PRIORITY', text: 'High Priority', color: '#8875B5' },
                { label: 'CONTEXT', text: 'Executive Sync', color: '#C69052' },
                { label: 'DETAIL', text: 'Verify budget lines', color: '#8875B5' },
                { label: 'UNSTRUCTURED', text: 'Malformed Fragment', color: '#5A5A60', malformed: true }
            ];

            fragmentTextures = cardData.map(data => {
                const c = document.createElement('canvas');
                c.width = 256;
                c.height = 144;
                const ctx = c.getContext('2d');

                ctx.fillStyle = data.malformed ? '#2A2A30' : '#F1EFE8';
                ctx.fillRect(0, 0, 256, 144);

                ctx.strokeStyle = data.color;
                ctx.lineWidth = 4;
                ctx.strokeRect(4, 4, 248, 136);

                ctx.fillStyle = data.color;
                ctx.fillRect(12, 14, 110, 26);
                ctx.fillStyle = data.malformed ? '#F1EFE8' : '#101014';
                ctx.font = 'bold 12px monospace';
                ctx.fillText(data.label, 20, 31);

                ctx.fillStyle = data.malformed ? '#A5A2AE' : '#242424';
                ctx.font = '500 14px sans-serif';
                ctx.fillText(data.text, 16, 75);

                ctx.fillStyle = data.color;
                ctx.fillRect(16, 105, 80, 4);

                const tex = new THREE.CanvasTexture(c);
                tex.colorSpace = THREE.SRGBColorSpace;
                return tex;
            });

            // 2. Parser Plate Texture
            const cParse = document.createElement('canvas');
            cParse.width = 256;
            cParse.height = 64;
            const ctxP = cParse.getContext('2d');
            ctxP.fillStyle = '#242424';
            ctxP.fillRect(0, 0, 256, 64);
            ctxP.fillStyle = '#8875B5';
            ctxP.fillRect(0, 0, 256, 8);
            ctxP.font = 'bold 15px monospace';
            ctxP.fillText('PARSE // LLM EXTRACTOR', 16, 40);
            const parseTex = new THREE.CanvasTexture(cParse);
            parseTex.colorSpace = THREE.SRGBColorSpace;
            parsePlateMat = new THREE.MeshStandardMaterial({ map: parseTex, roughness: 0.4 });

            // 3. Schema Gate Texture
            const cGate = document.createElement('canvas');
            cGate.width = 512;
            cGate.height = 128;
            const ctxG = cGate.getContext('2d');
            ctxG.fillStyle = '#181820';
            ctxG.fillRect(0, 0, 512, 128);
            ctxG.strokeStyle = '#8875B5';
            ctxG.lineWidth = 4;
            ctxG.strokeRect(6, 6, 500, 116);
            ctxG.fillStyle = '#F1EFE8';
            ctxG.font = 'bold 18px sans-serif';
            ctxG.fillText('STRICT JSON SCHEMA GATE', 24, 38);
            ctxG.fillStyle = '#8875B5';
            ctxG.font = '14px monospace';
            ctxG.fillText('SLOTS: [ACTION] [TIME] [PRIORITY] [CONTEXT]', 24, 80);
            const gateTex = new THREE.CanvasTexture(cGate);
            gateTex.colorSpace = THREE.SRGBColorSpace;
            schemaGateMat = new THREE.MeshStandardMaterial({ map: gateTex, roughness: 0.2, transparent: true, opacity: 0.85 });

            // 4. Review Plate Texture
            const cRev = document.createElement('canvas');
            cRev.width = 256;
            cRev.height = 64;
            const ctxR = cRev.getContext('2d');
            ctxR.fillStyle = '#C69052';
            ctxR.fillRect(0, 0, 256, 64);
            ctxR.fillStyle = '#101014';
            ctxR.font = 'bold 16px monospace';
            ctxR.fillText('REVIEW // HUMAN GATE', 14, 40);
            const revTex = new THREE.CanvasTexture(cRev);
            revTex.colorSpace = THREE.SRGBColorSpace;
            reviewPlateMat = new THREE.MeshStandardMaterial({ map: revTex, roughness: 0.3, metalness: 0.5 });

            // 5. Daily Planner Ledger Texture
            const cPlan = document.createElement('canvas');
            cPlan.width = 384;
            cPlan.height = 512;
            const ctxPl = cPlan.getContext('2d');
            ctxPl.fillStyle = '#141418';
            ctxPl.fillRect(0, 0, 384, 512);

            ctxPl.fillStyle = '#C69052';
            ctxPl.fillRect(0, 0, 384, 44);
            ctxPl.fillStyle = '#101014';
            ctxPl.font = 'bold 16px sans-serif';
            ctxPl.fillText('PLAN // DAILY ACTION LEDGER', 16, 28);

            const rows = [
                { time: '10:00 AM', title: 'Review project proposal', tag: 'HIGH' },
                { time: '02:00 PM', title: 'Executive Sync', tag: 'SYNC' },
                { time: '04:30 PM', title: 'Verify budget lines', tag: 'FINANCE' }
            ];

            rows.forEach((r, idx) => {
                const y = 70 + idx * 110;
                ctxPl.fillStyle = '#F1EFE8';
                ctxPl.fillRect(16, y, 352, 90);
                ctxPl.fillStyle = '#101014';
                ctxPl.font = 'bold 14px monospace';
                ctxPl.fillText(r.time, 28, y + 30);
                ctxPl.fillStyle = '#242424';
                ctxPl.font = '500 15px sans-serif';
                ctxPl.fillText(r.title, 28, y + 60);
                ctxPl.fillStyle = '#8875B5';
                ctxPl.fillRect(280, y + 16, 76, 24);
                ctxPl.fillStyle = '#F1EFE8';
                ctxPl.font = 'bold 11px monospace';
                ctxPl.fillText(r.tag, 290, y + 32);
            });

            ctxPl.fillStyle = '#242424';
            ctxPl.fillRect(16, 420, 352, 60);
            ctxPl.fillStyle = '#C69052';
            ctxPl.font = 'bold 14px monospace';
            ctxPl.fillText('SCORE UPDATE: ||| [RESOLVED]', 28, 456);

            const planTex = new THREE.CanvasTexture(cPlan);
            planTex.colorSpace = THREE.SRGBColorSpace;
            plannerMat = new THREE.MeshStandardMaterial({ map: planTex, roughness: 0.2, metalness: 0.15 });
        }

        function setupScene() {
            if (isInitialized) return;

            const width = container.clientWidth || 500;
            const height = container.clientHeight || 480;
            if (width === 0 || height === 0) return;

            createProceduralTextures();

            try {
                renderer = new THREE.WebGLRenderer({
                    canvas: canvas,
                    antialias: true,
                    alpha: true,
                    preserveDrawingBuffer: true,
                    powerPreference: 'high-performance'
                });
                renderer.setSize(width, height, false);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
                renderer.shadowMap.enabled = true;
                renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                
                renderer.outputColorSpace = THREE.SRGBColorSpace;
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.05;
            } catch (e) {
                if (fallback) fallback.style.display = 'flex';
                if (canvas) canvas.style.display = 'none';
                return;
            }

            scene = new THREE.Scene();

            camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);

            const keyLight = new THREE.DirectionalLight(0xFFFDF9, 1.4);
            keyLight.position.set(5, 8, 6);
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.width = isMobile ? 512 : 1024;
            keyLight.shadow.mapSize.height = isMobile ? 512 : 1024;
            keyLight.shadow.bias = -0.0004;
            scene.add(keyLight);

            const fillLight = new THREE.DirectionalLight(0xA5A2AE, 0.45);
            fillLight.position.set(-6, 2, -3);
            scene.add(fillLight);

            const rimLight = new THREE.DirectionalLight(0xC69052, 0.7);
            rimLight.position.set(3, 4, -5);
            scene.add(rimLight);

            const ambientLight = new THREE.AmbientLight(0xF4F4F6, 0.45);
            scene.add(ambientLight);

            deskGroup = new THREE.Group();

            const graphiteMat = new THREE.MeshStandardMaterial({
                color: colors.matteGraphite,
                roughness: 0.85,
                metalness: 0.15
            });

            const aluminiumMat = new THREE.MeshStandardMaterial({
                color: colors.brushedAluminium,
                metalness: 0.75,
                roughness: 0.3
            });

            const brassMat = new THREE.MeshStandardMaterial({
                color: colors.warmBrass,
                metalness: 0.8,
                roughness: 0.25
            });

            const violetMat = new THREE.MeshStandardMaterial({
                color: colors.dustyViolet,
                roughness: 0.4,
                metalness: 0.2
            });

            // 1. Grounded Console Base
            const baseGeo = createRoundedBoxGeometry(8.8, 0.25, 3.2, 0.05, 3);
            consoleBase = new THREE.Mesh(baseGeo, graphiteMat);
            consoleBase.position.set(0, -0.6, 0);
            consoleBase.receiveShadow = true;
            consoleBase.castShadow = true;
            deskGroup.add(consoleBase);

            const trimL = new THREE.Mesh(createRoundedBoxGeometry(0.08, 0.27, 3.24, 0.02, 2), aluminiumMat);
            trimL.position.set(-4.41, -0.6, 0);
            const trimR = trimL.clone();
            trimR.position.set(4.41, -0.6, 0);
            deskGroup.add(trimL, trimR);

            const railGeo = new THREE.BoxGeometry(8.0, 0.03, 0.12);
            const rail1 = new THREE.Mesh(railGeo, aluminiumMat);
            rail1.position.set(0, -0.46, -0.6);
            const rail2 = rail1.clone();
            rail2.position.set(0, -0.46, 0.6);
            deskGroup.add(rail1, rail2);

            // 2. Left: 6 Thought Fragments
            for (let i = 0; i < 6; i++) {
                const fragGroup = new THREE.Group();
                const cardGeo = createRoundedBoxGeometry(0.9, 0.55, 0.04, 0.02, 2);
                const cardMesh = new THREE.Mesh(cardGeo, new THREE.MeshStandardMaterial({
                    map: fragmentTextures[i],
                    roughness: 0.3
                }));
                cardMesh.castShadow = true;
                fragGroup.add(cardMesh);

                const initX = -3.8 + i * 0.45;
                const initZ = (i % 2 === 0 ? -0.55 : 0.55) + (Math.sin(i) * 0.1);
                const initRotY = (i % 2 === 0 ? 0.15 : -0.12);

                fragGroup.position.set(initX, -0.1 + (i % 3) * 0.08, initZ);
                fragGroup.rotation.y = initRotY;
                fragGroup.rotation.x = -0.1;

                deskGroup.add(fragGroup);
                fragmentGroups.push({
                    group: fragGroup,
                    initX, initZ, initRotY,
                    isMalformed: i === 5
                });
            }

            // 3. Centre-left: Parser Table
            parserTable = new THREE.Group();
            parserTable.position.set(-1.0, -0.1, 0);

            const parserGeo = createRoundedBoxGeometry(1.5, 0.95, 2.4, 0.04, 3);
            const parserMesh = new THREE.Mesh(parserGeo, graphiteMat);
            parserMesh.castShadow = true;
            parserMesh.receiveShadow = true;
            parserTable.add(parserMesh);

            const chGeo = new THREE.BoxGeometry(1.52, 0.04, 0.18);
            const ch1 = new THREE.Mesh(chGeo, violetMat);
            ch1.position.set(0, 0.49, -0.55);
            const ch2 = ch1.clone();
            ch2.position.set(0, 0.49, 0.55);
            parserTable.add(ch1, ch2);

            const parsePlateGeo = new THREE.BoxGeometry(0.9, 0.02, 0.3);
            const parsePlate = new THREE.Mesh(parsePlateGeo, parsePlateMat);
            parsePlate.position.set(0, 0.49, 0);
            parserTable.add(parsePlate);

            deskGroup.add(parserTable);

            // 4. Centre: Schema Gate
            schemaGate = new THREE.Group();
            schemaGate.position.set(0.3, 0.15, 0);

            const gateGeo = createRoundedBoxGeometry(0.12, 1.4, 2.4, 0.03, 2);
            const gateMesh = new THREE.Mesh(gateGeo, schemaGateMat);
            gateMesh.castShadow = true;
            schemaGate.add(gateMesh);

            const rimGeo = createRoundedBoxGeometry(0.14, 1.44, 2.44, 0.03, 2);
            const rimMesh = new THREE.Mesh(rimGeo, violetMat);
            rimMesh.position.set(0, 0, 0);
            schemaGate.add(rimMesh);

            deskGroup.add(schemaGate);

            // 5. Centre-right: Human Confirmation Gate
            brassBarrierGroup = new THREE.Group();
            brassBarrierGroup.position.set(1.4, 0.0, 0);

            const dialGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.1, 32);
            brassDial = new THREE.Mesh(dialGeo, brassMat);
            brassDial.position.set(0, -0.4, 1.1);
            brassDial.rotation.x = Math.PI / 2;
            brassBarrierGroup.add(brassDial);

            const revPlateGeo = new THREE.BoxGeometry(0.8, 0.02, 0.28);
            const revPlate = new THREE.Mesh(revPlateGeo, reviewPlateMat);
            revPlate.position.set(0, -0.42, 0.6);
            brassBarrierGroup.add(revPlate);

            const barrierArmGeo = createRoundedBoxGeometry(0.06, 0.22, 2.2, 0.02, 2);
            const barrierArm = new THREE.Mesh(barrierArmGeo, brassMat);
            barrierArm.position.set(0, 0.15, 0);
            barrierArm.castShadow = true;
            brassBarrierGroup.add(barrierArm);

            deskGroup.add(brassBarrierGroup);

            // 6. Right: Organised Daily Plan Ledger
            plannerLedgerGroup = new THREE.Group();
            plannerLedgerGroup.position.set(2.6, 0.8, 0.0);

            const ledgerFrameGeo = createRoundedBoxGeometry(1.9, 2.6, 0.1, 0.04, 3);
            const ledgerFrameMesh = new THREE.Mesh(ledgerFrameGeo, aluminiumMat);
            ledgerFrameMesh.castShadow = true;
            plannerLedgerGroup.add(ledgerFrameMesh);

            const ledgerScreenGeo = new THREE.PlaneGeometry(1.8, 2.5);
            const ledgerScreen = new THREE.Mesh(ledgerScreenGeo, plannerMat);
            ledgerScreen.position.set(0, 0, 0.055);
            plannerLedgerGroup.add(ledgerScreen);

            for (let s = 0; s < 3; s++) {
                const segGeo = new THREE.BoxGeometry(0.12, 0.22, 0.04);
                const segMat = new THREE.MeshStandardMaterial({
                    color: colors.matteGraphite,
                    roughness: 0.5
                });
                const segMesh = new THREE.Mesh(segGeo, segMat);
                segMesh.position.set(0.5 + s * 0.18, 1.1, 0.07);
                plannerLedgerGroup.add(segMesh);
                scoreSegments.push({ mesh: segMesh, mat: segMat });
            }

            const strutGeo = new THREE.BoxGeometry(0.18, 1.2, 0.18);
            const strutL = new THREE.Mesh(strutGeo, aluminiumMat);
            strutL.position.set(-0.4, -1.5, -0.05);
            const strutR = strutL.clone();
            strutR.position.set(0.4, -1.5, -0.05);
            plannerLedgerGroup.add(strutL, strutR);

            plannerLedgerGroup.rotation.y = -0.2;
            plannerLedgerGroup.rotation.x = -0.04;
            deskGroup.add(plannerLedgerGroup);

            // 7. Ground shadow disc
            const shadowGeo = new THREE.PlaneGeometry(9.4, 3.8);
            const shadowCanvas = createShadowTexture();
            const shadowMap = new THREE.CanvasTexture(shadowCanvas);
            const shadowMat = new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, opacity: 0.42 });
            const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
            shadowMesh.position.set(0, -0.74, 0);
            shadowMesh.rotation.x = -Math.PI / 2;
            scene.add(shadowMesh);

            scene.add(deskGroup);
            isInitialized = true;

            fitDeskToCamera();

            if (isReducedMotion) {
                applyAwaitingReviewState();
            }
        }

        function createShadowTexture() {
            const c = document.createElement('canvas');
            c.width = 256;
            c.height = 64;
            const ctx = c.getContext('2d');
            const grad = ctx.createRadialGradient(128, 32, 0, 128, 32, 120);
            grad.addColorStop(0, 'rgba(0,0,0,0.6)');
            grad.addColorStop(0.5, 'rgba(0,0,0,0.22)');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 256, 64);
            return c;
        }

        function fitDeskToCamera() {
            if (!deskGroup || !camera || !container) return;

            const w = container.clientWidth;
            const h = container.clientHeight;
            if (w === 0 || h === 0) return;

            deskGroup.position.set(0, 0, 0);

            const bbox = new THREE.Box3().setFromObject(deskGroup);
            const maxDim = Math.max(bbox.max.x - bbox.min.x, bbox.max.y - bbox.min.y, bbox.max.z - bbox.min.z);
            const fovRad = (camera.fov * Math.PI) / 180;
            const aspect = w / h;

            let fitDistance = maxDim / (2 * Math.tan(fovRad / 2));
            if (aspect < 1.0) {
                fitDistance = fitDistance / (aspect * 0.9);
            }

            const cameraDistance = fitDistance * 1.11;
            camera.position.set(cameraDistance * 0.45, cameraDistance * 0.38, cameraDistance * 0.82);
            camera.lookAt(0, -0.15, 0);

            camera.aspect = aspect;
            camera.updateProjectionMatrix();
        }

        function applyInitialState() {
            currentState = 'idle';
            animProgress = 0.0;
            userHasApproved = false;

            if (approveBtn) approveBtn.disabled = true;
            if (statusEl) statusEl.textContent = 'Structured plan ready for review.';

            fragmentGroups.forEach(f => {
                f.group.position.set(f.initX, -0.1, f.initZ);
                f.group.rotation.y = f.initRotY;
                f.group.scale.set(1, 1, 1);
            });

            if (brassBarrierGroup) brassBarrierGroup.position.y = 0.0;
            if (brassDial) brassDial.rotation.z = 0;

            scoreSegments.forEach(s => s.mat.color.setHex(colors.matteGraphite));

            updateNarrativeStep(0);
            fitDeskToCamera();
            requestRender();
        }

        function applyAwaitingReviewState() {
            currentState = 'awaiting-review';
            animProgress = 2.0;

            if (approveBtn) approveBtn.disabled = false;
            if (statusEl) statusEl.textContent = 'Structured plan ready for review.';

            fragmentGroups.forEach((f, idx) => {
                if (f.isMalformed) {
                    f.group.position.set(0.1, -0.05, 0.85);
                    f.group.rotation.y = 0.4;
                } else {
                    f.group.position.set(1.1, 0.05, (idx % 2 === 0 ? -0.45 : 0.45));
                    f.group.rotation.y = 0;
                    f.group.rotation.x = 0;
                }
            });

            if (brassBarrierGroup) brassBarrierGroup.position.y = 0.0;
            if (brassDial) brassDial.rotation.z = 0;

            scoreSegments.forEach(s => s.mat.color.setHex(colors.matteGraphite));

            updateNarrativeStep(3);
            fitDeskToCamera();
            requestRender();
        }

        function applyApprovedFinalState() {
            currentState = 'complete';
            animProgress = 3.6;
            userHasApproved = true;

            if (approveBtn) approveBtn.disabled = true;
            if (statusEl) statusEl.textContent = 'Plan flow approved.';

            fragmentGroups.forEach((f, idx) => {
                if (f.isMalformed) {
                    f.group.position.set(0.1, -0.05, 0.85);
                } else {
                    f.group.position.set(2.6, 0.8 + (idx * 0.02), -0.05);
                    f.group.rotation.y = -0.2;
                    f.group.scale.set(0.85, 0.85, 0.85);
                }
            });

            if (brassBarrierGroup) brassBarrierGroup.position.y = 0.5;
            if (brassDial) brassDial.rotation.z = Math.PI / 2;

            scoreSegments.forEach(s => s.mat.color.setHex(colors.warmBrass));

            updateNarrativeStep(5);
            fitDeskToCamera();
            requestRender();
        }

        function updateNarrativeStep(stepIndex) {
            stepItems.forEach((li, idx) => {
                if (idx === stepIndex) {
                    li.classList.add('active');
                } else {
                    li.classList.remove('active');
                }
            });
        }

        if (approveBtn) {
            approveBtn.addEventListener('click', () => {
                if (currentState === 'awaiting-review') {
                    if (isReducedMotion) {
                        applyApprovedFinalState();
                    } else {
                        currentState = 'approved';
                        animProgress = 2.0;
                        approveBtn.disabled = true;
                        if (statusEl) statusEl.textContent = 'Plan flow approved.';
                        requestRender();
                    }
                }
            });
        }

        if (replayBtn) {
            replayBtn.addEventListener('click', () => {
                applyInitialState();
                if (!isReducedMotion) {
                    requestRender();
                } else {
                    applyAwaitingReviewState();
                }
            });
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    setupScene();
                    if (currentState === 'idle' && !isReducedMotion) {
                        animProgress = 0;
                        requestRender();
                    }
                }
            });
        }, { threshold: 0.1 });

        observer.observe(container);

        if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(() => {
                const w = container.clientWidth;
                const h = container.clientHeight;
                if (w === 0 || h === 0) return;

                isMobile = window.innerWidth <= 768;
                if (renderer && camera) {
                    renderer.setSize(w, h, false);
                    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 1.5));
                    fitDeskToCamera();
                    requestRender();
                }
            });
            resizeObserver.observe(container);
        }

        function renderFrame() {
            if (!isVisible || !renderer || !scene || !camera || !deskGroup) {
                isLooping = false;
                return;
            }

            const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

            if (currentState === 'idle' || currentState === 'parsing' || currentState === 'validating') {
                if (animProgress < 2.0) {
                    animProgress += 0.015;

                    if (animProgress < 0.7) {
                        currentState = 'idle';
                        const t = easeInOut(animProgress / 0.7);
                        fragmentGroups.forEach(f => {
                            f.group.position.x = f.initX + 0.6 * t;
                        });
                        updateNarrativeStep(0);
                    }
                    else if (animProgress >= 0.7 && animProgress < 1.3) {
                        currentState = 'parsing';
                        const t = easeInOut((animProgress - 0.7) / 0.6);
                        fragmentGroups.forEach(f => {
                            f.group.position.x = (f.initX + 0.6) + (1.2 * t);
                            f.group.rotation.y = f.initRotY * (1 - t);
                        });
                        updateNarrativeStep(1);
                    }
                    else if (animProgress >= 1.3 && animProgress < 2.0) {
                        currentState = 'validating';
                        const t = easeInOut((animProgress - 1.3) / 0.7);
                        fragmentGroups.forEach(f => {
                            if (f.isMalformed) {
                                f.group.position.x = -0.5 + (0.6 * Math.min(0.8, t));
                            } else {
                                f.group.position.x = -0.5 + (1.6 * t);
                            }
                        });
                        updateNarrativeStep(2);
                    }

                    requestAnimationFrame(renderFrame);
                } else {
                    applyAwaitingReviewState();
                    isLooping = false;
                }
            }
            else if (currentState === 'approved') {
                if (animProgress < 3.6) {
                    animProgress += 0.015;

                    if (animProgress >= 2.0 && animProgress < 2.7) {
                        const t = easeInOut((animProgress - 2.0) / 0.7);
                        brassBarrierGroup.position.y = 0.5 * t;
                        brassDial.rotation.z = (Math.PI / 2) * t;

                        fragmentGroups.forEach(f => {
                            if (!f.isMalformed) {
                                f.group.position.x = 1.1 + (1.5 * t);
                                f.group.rotation.y = -0.2 * t;
                            }
                        });
                        updateNarrativeStep(4);
                    }
                    else if (animProgress >= 2.7 && animProgress < 3.6) {
                        const t = easeInOut((animProgress - 2.7) / 0.9);
                        const filledCount = Math.floor(t * 3.99);
                        scoreSegments.forEach((s, idx) => {
                            if (idx < filledCount) {
                                s.mat.color.setHex(colors.warmBrass);
                            }
                        });
                        updateNarrativeStep(5);
                    }

                    requestAnimationFrame(renderFrame);
                } else {
                    applyApprovedFinalState();
                    isLooping = false;
                }
            }

            renderer.render(scene, camera);
        }

        function requestRender() {
            if (!isLooping) {
                isLooping = true;
                requestAnimationFrame(renderFrame);
            }
        }
    }

    initThinkingDecisionDesk();

    // -------------------------------------------------------------
    // Engineering Practice Section Entrance Motion Observer
    // -------------------------------------------------------------
    const practiceRows = document.querySelectorAll('.practice-row-item');
    const isReducedMotionPractice = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (practiceRows.length > 0) {
        if (isReducedMotionPractice) {
            practiceRows.forEach(row => row.classList.add('practice-row-visible'));
        } else {
            practiceRows.forEach(row => row.classList.add('practice-row-animate'));

            const practiceObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        practiceRows.forEach((row, index) => {
                            setTimeout(() => {
                                row.classList.add('practice-row-visible');
                            }, index * 80);
                        });
                        practiceObserver.disconnect();
                    }
                });
            }, { threshold: 0.15 });

            const practiceSection = document.getElementById('experience');
            if (practiceSection) {
                practiceObserver.observe(practiceSection);
            }
        }
    }

    // -------------------------------------------------------------
    // Contact Form Mailto Handler
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('contactName');
            const emailInput = document.getElementById('contactEmail');
            const messageInput = document.getElementById('contactMessage');

            if (!nameInput || !emailInput || !messageInput) return;

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !message) {
                return;
            }

            const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject details:\n${message}`);

            window.location.href = `mailto:jangirrohit7742@gmail.com?subject=${subject}&body=${body}`;
        });
    }

    // -------------------------------------------------------------
    // Dynamic Copyright Year Generator
    // -------------------------------------------------------------
    const copyrightYearEl = document.getElementById('copyrightYear');
    if (copyrightYearEl) {
        copyrightYearEl.textContent = new Date().getFullYear().toString();
    }
});


