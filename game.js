document.addEventListener('DOMContentLoaded', () => {
    // Game constants
    const GAME_WIDTH = 800;
    const GAME_HEIGHT = 600;
    const MARIO_WIDTH = 30;
    const MARIO_HEIGHT = 40;
    const GRAVITY = 0.5;
    const JUMP_FORCE = 12;
    const MARIO_SPEED = 5;
    const BASE_BARREL_SPEED = 3;
    const CLIMB_SPEED = 3;

    // Game variables
    let score = 0;
    let lives = 3;
    let level = 1;
    let gameRunning = true;
    let animationId;
    let barrels = [];
    let lastBarrelTime = 0;
    let barrelInterval = 2500; // Will decrease with level
    let barrelSpeed = BASE_BARREL_SPEED; // Will increase with level

    // Level data - structure with platforms and ladders
    const levels = [
        {
            platforms: [
                { x: 0, y: GAME_HEIGHT - 20, width: GAME_WIDTH, height: 20 },
                { x: 100, y: GAME_HEIGHT - 120, width: GAME_WIDTH - 100, height: 20 },
                { x: 0, y: GAME_HEIGHT - 220, width: GAME_WIDTH - 100, height: 20 },
                { x: 100, y: GAME_HEIGHT - 320, width: GAME_WIDTH - 100, height: 20 },
                { x: 0, y: GAME_HEIGHT - 420, width: GAME_WIDTH - 100, height: 20 },
                { x: 100, y: GAME_HEIGHT - 520, width: GAME_WIDTH - 200, height: 20 },
            ],
            ladders: [
                { x: 150, y: GAME_HEIGHT - 120, height: 100 },
                { x: GAME_WIDTH - 150, y: GAME_HEIGHT - 220, height: 100 },
                { x: 200, y: GAME_HEIGHT - 320, height: 100 },
                { x: GAME_WIDTH - 200, y: GAME_HEIGHT - 420, height: 100 },
                { x: 250, y: GAME_HEIGHT - 520, height: 100 },
            ],
            donkeyKong: { x: 120, y: GAME_HEIGHT - 580 },
            princess: { x: GAME_WIDTH - 100, y: GAME_HEIGHT - 560 },
            barrelSpeed: BASE_BARREL_SPEED,
            barrelInterval: 2500
        },
        {
            platforms: [
                { x: 0, y: GAME_HEIGHT - 20, width: GAME_WIDTH, height: 20 },
                { x: 150, y: GAME_HEIGHT - 120, width: GAME_WIDTH - 150, height: 20 },
                { x: 0, y: GAME_HEIGHT - 220, width: GAME_WIDTH - 200, height: 20 },
                { x: 200, y: GAME_HEIGHT - 320, width: GAME_WIDTH - 200, height: 20 },
                { x: 0, y: GAME_HEIGHT - 420, width: GAME_WIDTH - 250, height: 20 },
                { x: 250, y: GAME_HEIGHT - 520, width: GAME_WIDTH - 300, height: 20 },
            ],
            ladders: [
                { x: 200, y: GAME_HEIGHT - 120, height: 100 },
                { x: GAME_WIDTH - 220, y: GAME_HEIGHT - 220, height: 100 },
                { x: 250, y: GAME_HEIGHT - 320, height: 100 },
                { x: GAME_WIDTH - 270, y: GAME_HEIGHT - 420, height: 100 },
                { x: 300, y: GAME_HEIGHT - 520, height: 100 },
            ],
            donkeyKong: { x: 270, y: GAME_HEIGHT - 580 },
            princess: { x: GAME_WIDTH - 100, y: GAME_HEIGHT - 560 },
            barrelSpeed: BASE_BARREL_SPEED * 1.2,
            barrelInterval: 2200
        },
        {
            platforms: [
                { x: 0, y: GAME_HEIGHT - 20, width: GAME_WIDTH, height: 20 },
                { x: 180, y: GAME_HEIGHT - 120, width: GAME_WIDTH - 230, height: 20 },
                { x: 50, y: GAME_HEIGHT - 220, width: GAME_WIDTH - 230, height: 20 },
                { x: 230, y: GAME_HEIGHT - 320, width: GAME_WIDTH - 280, height: 20 },
                { x: 80, y: GAME_HEIGHT - 420, width: GAME_WIDTH - 280, height: 20 },
                { x: 280, y: GAME_HEIGHT - 520, width: GAME_WIDTH - 350, height: 20 },
            ],
            ladders: [
                { x: 230, y: GAME_HEIGHT - 120, height: 100 },
                { x: 100, y: GAME_HEIGHT - 220, height: 100 },
                { x: 280, y: GAME_HEIGHT - 320, height: 100 },
                { x: 130, y: GAME_HEIGHT - 420, height: 100 },
                { x: 330, y: GAME_HEIGHT - 520, height: 100 },
                // Extra zigzagging ladders to increase complexity
                { x: 450, y: GAME_HEIGHT - 120, height: 100 },
                { x: 550, y: GAME_HEIGHT - 320, height: 100 },
                { x: 400, y: GAME_HEIGHT - 520, height: 100 },
            ],
            donkeyKong: { x: 300, y: GAME_HEIGHT - 580 },
            princess: { x: GAME_WIDTH - 120, y: GAME_HEIGHT - 560 },
            barrelSpeed: BASE_BARREL_SPEED * 1.4,
            barrelInterval: 1800
        },
        {
            platforms: [
                { x: 0, y: GAME_HEIGHT - 20, width: GAME_WIDTH, height: 20 },
                { x: 200, y: GAME_HEIGHT - 120, width: GAME_WIDTH - 250, height: 20 },
                { x: 0, y: GAME_HEIGHT - 220, width: GAME_WIDTH - 280, height: 20 },
                { x: 250, y: GAME_HEIGHT - 320, width: GAME_WIDTH - 300, height: 20 },
                { x: 0, y: GAME_HEIGHT - 420, width: GAME_WIDTH - 330, height: 20 },
                { x: 300, y: GAME_HEIGHT - 520, width: GAME_WIDTH - 380, height: 20 },
                // Additional shorter platforms to make navigation harder
                { x: 550, y: GAME_HEIGHT - 170, width: 120, height: 20 },
                { x: 150, y: GAME_HEIGHT - 370, width: 120, height: 20 },
                { x: 580, y: GAME_HEIGHT - 470, width: 120, height: 20 },
            ],
            ladders: [
                { x: 250, y: GAME_HEIGHT - 120, height: 100 },
                { x: 80, y: GAME_HEIGHT - 220, height: 100 },
                { x: 300, y: GAME_HEIGHT - 320, height: 100 },
                { x: 120, y: GAME_HEIGHT - 420, height: 100 },
                { x: 350, y: GAME_HEIGHT - 520, height: 100 },
                // Ladders for additional platforms
                { x: 580, y: GAME_HEIGHT - 170, height: 50 },
                { x: 200, y: GAME_HEIGHT - 370, height: 50 },
                { x: 620, y: GAME_HEIGHT - 470, height: 50 },
            ],
            donkeyKong: { x: 320, y: GAME_HEIGHT - 580 },
            princess: { x: GAME_WIDTH - 130, y: GAME_HEIGHT - 560 },
            barrelSpeed: BASE_BARREL_SPEED * 1.6,
            barrelInterval: 1500
        }
    ];

    // Game elements
    const gameBoard = document.getElementById('game-board');
    const scoreElement = document.getElementById('score');
    const livesElement = document.getElementById('lives');
    const levelElement = document.getElementById('level');
    const gameOverScreen = document.getElementById('game-over');
    const winScreen = document.getElementById('win-screen');
    const restartButton = document.getElementById('restart-button');
    const nextLevelButton = document.getElementById('next-level-button');

    // Player
    const mario = {
        x: 50,
        y: GAME_HEIGHT - MARIO_HEIGHT - 20,
        width: MARIO_WIDTH,
        height: MARIO_HEIGHT,
        vx: 0,
        vy: 0,
        jumping: false,
        climbing: false,
        onLadder: false,
        element: null,
        facingRight: true,
    };

    // Donkey Kong and Princess
    let donkeyKong = {
        x: levels[level - 1].donkeyKong.x,
        y: levels[level - 1].donkeyKong.y,
        element: null
    };

    let princess = {
        x: levels[level - 1].princess.x,
        y: levels[level - 1].princess.y,
        element: null
    };

    // Create game elements
    function createMarioElement() {
        const marioElement = document.createElement('div');
        marioElement.className = 'mario';
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('viewBox', '0 0 30 40');
        
        // Simple Mario SVG
        const head = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        head.setAttribute('x', '5');
        head.setAttribute('y', '0');
        head.setAttribute('width', '20');
        head.setAttribute('height', '15');
        head.setAttribute('class', 'mario-head');
        
        const body = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        body.setAttribute('x', '5');
        body.setAttribute('y', '15');
        body.setAttribute('width', '20');
        body.setAttribute('height', '10');
        body.setAttribute('class', 'mario-body');
        
        const legs = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        legs.setAttribute('x', '5');
        legs.setAttribute('y', '25');
        legs.setAttribute('width', '20');
        legs.setAttribute('height', '15');
        legs.setAttribute('class', 'mario-outfit');
        
        const mustache = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        mustache.setAttribute('x', '8');
        mustache.setAttribute('y', '10');
        mustache.setAttribute('width', '14');
        mustache.setAttribute('height', '3');
        mustache.setAttribute('class', 'mario-mustache');
        
        svg.appendChild(head);
        svg.appendChild(body);
        svg.appendChild(legs);
        svg.appendChild(mustache);
        
        marioElement.appendChild(svg);
        gameBoard.appendChild(marioElement);
        
        return marioElement;
    }

    function createDonkeyKongElement() {
        const dkElement = document.createElement('div');
        dkElement.className = 'donkey-kong';
        
        // Simple DK representation (brown rectangle)
        dkElement.style.backgroundColor = '#8B4513';
        gameBoard.appendChild(dkElement);
        
        return dkElement;
    }

    function createPrincessElement() {
        const princessElement = document.createElement('div');
        princessElement.className = 'princess';
        
        // Simple Princess representation (pink rectangle)
        princessElement.style.backgroundColor = '#FFC0CB';
        gameBoard.appendChild(princessElement);
        
        return princessElement;
    }

    function createBarrel() {
        const barrel = {
            x: donkeyKong.x + 30,
            y: donkeyKong.y + 30,
            vx: barrelSpeed,
            vy: 0,
            width: 30,
            height: 30,
            onGround: false,
            onLadder: false,
            rollingLeft: false, // Track rolling direction by platform
            element: document.createElement('div')
        };
        
        barrel.element.className = 'barrel';
        gameBoard.appendChild(barrel.element);
        barrels.push(barrel);
        
        return barrel;
    }

    // Create level elements (platforms and ladders)
    function createLevel(levelData) {
        // Create platforms
        levelData.platforms.forEach(platform => {
            const platformElement = document.createElement('div');
            platformElement.className = 'platform';
            platformElement.style.left = `${platform.x}px`;
            platformElement.style.top = `${platform.y}px`;
            platformElement.style.width = `${platform.width}px`;
            gameBoard.appendChild(platformElement);
        });
        
        // Create ladders
        levelData.ladders.forEach(ladder => {
            const ladderElement = document.createElement('div');
            ladderElement.className = 'ladder';
            ladderElement.style.left = `${ladder.x}px`;
            ladderElement.style.top = `${ladder.y - ladder.height}px`;
            ladderElement.style.height = `${ladder.height}px`;
            
            // Add ladder rungs
            const rungCount = Math.floor(ladder.height / 15);
            for (let i = 0; i < rungCount; i++) {
                const rung = document.createElement('div');
                rung.className = 'rung';
                rung.style.top = `${i * 15 + 5}px`;
                ladderElement.appendChild(rung);
            }
            
            gameBoard.appendChild(ladderElement);
        });
    }

    // Check collisions
    function checkPlatformCollision(object) {
        // First check if we're already below a platform (prevents tunneling)
        const prevY = object.y - object.vy;
        
        for (const platform of levels[level - 1].platforms) {
            // Check if object was above platform in previous frame and is now below it
            if (prevY + object.height <= platform.y && 
                object.y + object.height >= platform.y &&
                object.x + object.width > platform.x && 
                object.x < platform.x + platform.width) {
                return {
                    collision: true,
                    platform: platform,
                    fromAbove: true
                };
            }
            
            // Regular collision check
            if (object.y + object.height >= platform.y && 
                object.y + object.height <= platform.y + 10 &&
                object.x + object.width > platform.x && 
                object.x < platform.x + platform.width) {
                return {
                    collision: true,
                    platform: platform,
                    fromAbove: false
                };
            }
        }
        return { collision: false };
    }

    function checkLadderCollision(object) {
        for (const ladder of levels[level - 1].ladders) {
            if (object.x + object.width / 2 > ladder.x && 
                object.x + object.width / 2 < ladder.x + 30 &&
                object.y + object.height >= ladder.y - ladder.height && 
                object.y <= ladder.y) {
                return {
                    collision: true,
                    ladder: ladder
                };
            }
        }
        return { collision: false };
    }

    function checkBarrelCollision() {
        for (const barrel of barrels) {
            if (mario.x < barrel.x + barrel.width &&
                mario.x + mario.width > barrel.x &&
                mario.y < barrel.y + barrel.height &&
                mario.y + mario.height > barrel.y) {
                return true;
            }
        }
        return false;
    }

    function checkPrincessCollision() {
        return (mario.x < princess.x + 30 &&
                mario.x + mario.width > princess.x &&
                mario.y < princess.y + 45 &&
                mario.y + mario.height > princess.y);
    }

    // Update game state
    function updateMario() {
        // Reset climbing state
        if (!mario.onLadder) {
            mario.climbing = false;
        }
        
        // Apply gravity if not climbing
        if (!mario.climbing) {
            mario.vy += GRAVITY;
        }
        
        // Update position
        mario.x += mario.vx;
        mario.y += mario.vy;
        
        // Check platform collision
        const platformCollision = checkPlatformCollision(mario);
        if (platformCollision.collision) {
            mario.y = platformCollision.platform.y - mario.height;
            mario.vy = 0;
            mario.jumping = false;
        }
        
        // Check ladder collision
        const ladderCollision = checkLadderCollision(mario);
        mario.onLadder = ladderCollision.collision;
        
        // Check boundaries
        if (mario.x < 0) mario.x = 0;
        if (mario.x + mario.width > GAME_WIDTH) mario.x = GAME_WIDTH - mario.width;
        
        // Update element position
        mario.element.style.left = `${mario.x}px`;
        mario.element.style.top = `${mario.y}px`;
        
        // Update facing direction
        if (mario.vx > 0) {
            mario.facingRight = true;
            mario.element.style.transform = 'scaleX(1)';
        } else if (mario.vx < 0) {
            mario.facingRight = false;
            mario.element.style.transform = 'scaleX(-1)';
        }
    }

    function updateBarrels() {
        const now = Date.now();
        
        // Create new barrels periodically
        if (now - lastBarrelTime > barrelInterval && gameRunning) {
            createBarrel();
            lastBarrelTime = now;
        }
        
        for (let i = barrels.length - 1; i >= 0; i--) {
            const barrel = barrels[i];
            
            // Store previous position for collision detection
            const prevX = barrel.x;
            const prevY = barrel.y;
            
            // Apply gravity if not on ladder
            if (!barrel.onLadder) {
                barrel.vy += GRAVITY * 0.8; // Slightly reduced gravity for barrels
            }
            
            // Move barrel
            barrel.x += barrel.vx;
            barrel.y += barrel.vy;
            
            // Check platform collision
            const platformCollision = checkPlatformCollision(barrel);
            if (platformCollision.collision) {
                // Fix barrel position on platform to prevent clipping
                barrel.y = platformCollision.platform.y - barrel.height;
                barrel.vy = 0;
                barrel.onGround = true;
                
                // Determine rolling direction based on platform position
                const platformIndex = levels[level - 1].platforms.indexOf(platformCollision.platform);
                const shouldRollLeft = platformIndex % 2 === 1; // Odd platforms roll left
                
                // If barrel just landed on this platform, set proper direction
                if (!barrel.onLadder && Math.abs(barrel.vx) < 0.1) {
                    barrel.rollingLeft = shouldRollLeft;
                    barrel.vx = shouldRollLeft ? -barrelSpeed : barrelSpeed;
                }
                
                // If barrel was on a ladder, set proper direction for this platform
                if (barrel.onLadder) {
                    barrel.onLadder = false;
                    barrel.rollingLeft = shouldRollLeft;
                    barrel.vx = shouldRollLeft ? -barrelSpeed : barrelSpeed;
                }
                
                // Check if barrel is at the edge of a platform to fall off
                const edgeBuffer = 5;
                if ((barrel.x <= platformCollision.platform.x + edgeBuffer && barrel.vx < 0) || 
                    (barrel.x + barrel.width >= platformCollision.platform.x + platformCollision.platform.width - edgeBuffer && barrel.vx > 0)) {
                    barrel.onGround = false;
                }
                
                // Check for ladder - in original DK, barrels occasionally go down ladders
                if (Math.abs(barrel.x - (platformCollision.platform.x + platformCollision.platform.width / 2)) > 50) {
                    const ladderChance = 0.025; // 2.5% chance per frame when eligible
                    if (Math.random() < ladderChance) {
                        const ladderCollision = checkLadderCollision(barrel);
                        if (ladderCollision.collision) {
                            // Center barrel on ladder
                            barrel.x = ladderCollision.ladder.x;
                            barrel.onLadder = true;
                            barrel.vx = 0;
                            barrel.vy = barrelSpeed * 0.8;
                        }
                    }
                }
            } else {
                barrel.onGround = false;
                
                // Check if barrel reached bottom of ladder
                if (barrel.onLadder) {
                    const ladderCollision = checkLadderCollision(barrel);
                    if (!ladderCollision.collision) {
                        // Barrel has reached the bottom of the ladder
                        barrel.onLadder = false;
                        // Find the platform right below
                        for (const platform of levels[level - 1].platforms) {
                            if (Math.abs(barrel.y + barrel.height - platform.y) < 10 &&
                                barrel.x + barrel.width > platform.x && 
                                barrel.x < platform.x + platform.width) {
                                // Set direction based on platform
                                const platformIndex = levels[level - 1].platforms.indexOf(platform);
                                barrel.rollingLeft = platformIndex % 2 === 1;
                                barrel.vx = barrel.rollingLeft ? -barrelSpeed : barrelSpeed;
                                break;
                            }
                        }
                    }
                }
                
                // If the barrel has fallen off the screen, remove it
                if (barrel.y > GAME_HEIGHT) {
                    barrel.element.remove();
                    barrels.splice(i, 1);
                    score += 10;
                    updateScore();
                    continue;
                }
            }
            
            // Ensure barrels don't go out of bounds horizontally
            if (barrel.x < 0) {
                barrel.x = 0;
                barrel.vx = barrelSpeed;
                barrel.rollingLeft = false;
            } else if (barrel.x + barrel.width > GAME_WIDTH) {
                barrel.x = GAME_WIDTH - barrel.width;
                barrel.vx = -barrelSpeed;
                barrel.rollingLeft = true;
            }
            
            // Update barrel position
            barrel.element.style.left = `${barrel.x}px`;
            barrel.element.style.top = `${barrel.y}px`;
            
            // Rotate barrel based on movement - faster rotation when rolling
            const rotationSpeed = barrel.onGround ? 8 : 3;
            const rotationDirection = barrel.vx > 0 ? 1 : -1;
            barrel.element.style.transform = `rotate(${barrel.x * rotationSpeed * rotationDirection % 360}deg)`;
        }
    }

    function update() {
        if (!gameRunning) return;
        
        updateMario();
        updateBarrels();
        
        // Check if Mario hits a barrel
        if (checkBarrelCollision()) {
            loseLife();
        }
        
        // Check if Mario reaches the princess
        if (checkPrincessCollision()) {
            levelComplete();
        }
        
        // Continue animation
        animationId = requestAnimationFrame(update);
    }

    function loseLife() {
        lives--;
        updateLives();
        
        if (lives <= 0) {
            gameOver();
        } else {
            resetMario();
        }
    }

    function resetMario() {
        mario.x = 50;
        mario.y = GAME_HEIGHT - MARIO_HEIGHT - 20;
        mario.vx = 0;
        mario.vy = 0;
        mario.jumping = false;
        mario.climbing = false;
    }

    function gameOver() {
        gameRunning = false;
        gameOverScreen.classList.remove('hidden');
    }

    function levelComplete() {
        gameRunning = false;
        winScreen.classList.remove('hidden');
        
        // Add bonus points
        score += 1000 + lives * 500;
        updateScore();
    }

    function updateScore() {
        scoreElement.textContent = score;
    }

    function updateLives() {
        livesElement.textContent = lives;
    }

    function updateLevel() {
        levelElement.textContent = level;
    }

    // Input handling
    const keys = {};

    document.addEventListener('keydown', (e) => {
        keys[e.key] = true;
        
        if (e.key === 'ArrowLeft' && gameRunning) {
            mario.vx = -MARIO_SPEED;
        } else if (e.key === 'ArrowRight' && gameRunning) {
            mario.vx = MARIO_SPEED;
        } else if (e.key === 'ArrowUp' && gameRunning) {
            if (mario.onLadder) {
                mario.climbing = true;
                mario.vy = -CLIMB_SPEED;
            }
        } else if (e.key === 'ArrowDown' && gameRunning) {
            if (mario.onLadder) {
                mario.climbing = true;
                mario.vy = CLIMB_SPEED;
            }
        } else if (e.key === ' ' && !mario.jumping && !mario.climbing && gameRunning) {
            mario.vy = -JUMP_FORCE;
            mario.jumping = true;
        }
        
        // Prevent scrolling with arrow keys
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
            e.preventDefault();
        }
    });

    document.addEventListener('keyup', (e) => {
        keys[e.key] = false;
        
        if ((e.key === 'ArrowLeft' && mario.vx < 0) || 
            (e.key === 'ArrowRight' && mario.vx > 0)) {
            mario.vx = 0;
        }
        
        if ((e.key === 'ArrowUp' && mario.vy < 0 && mario.climbing) || 
            (e.key === 'ArrowDown' && mario.vy > 0 && mario.climbing)) {
            mario.vy = 0;
        }
    });

    // Game initialization and restart
    function initGame() {
        // Clear game board
        gameBoard.innerHTML = '';
        
        // Reset game state
        score = level > 1 ? score : 0; // Keep score between levels
        lives = level > 1 ? lives : 3; // Keep lives between levels
        gameRunning = true;
        barrels = [];
        lastBarrelTime = 0;
        
        // Set level-specific barrel properties
        barrelSpeed = levels[level - 1].barrelSpeed;
        barrelInterval = levels[level - 1].barrelInterval;
        
        // Create level elements
        createLevel(levels[level - 1]);
        
        // Create game characters
        mario.element = createMarioElement();
        donkeyKong.x = levels[level - 1].donkeyKong.x;
        donkeyKong.y = levels[level - 1].donkeyKong.y;
        donkeyKong.element = createDonkeyKongElement();
        princess.x = levels[level - 1].princess.x;
        princess.y = levels[level - 1].princess.y;
        princess.element = createPrincessElement();
        
        // Update positions
        resetMario();
        donkeyKong.element.style.left = `${donkeyKong.x}px`;
        donkeyKong.element.style.top = `${donkeyKong.y}px`;
        princess.element.style.left = `${princess.x}px`;
        princess.element.style.top = `${princess.y}px`;
        
        // Update HUD
        updateScore();
        updateLives();
        updateLevel();
        
        // Hide screens
        gameOverScreen.classList.add('hidden');
        winScreen.classList.add('hidden');
        
        // Start game loop
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        animationId = requestAnimationFrame(update);
    }

    // Event listeners for buttons
    restartButton.addEventListener('click', () => {
        level = 1;
        initGame();
    });

    nextLevelButton.addEventListener('click', () => {
        level++;
        if (level > levels.length) {
            level = 1; // Loop back to first level if we've completed all
        }
        initGame();
    });

    // Start the game
    initGame();
});