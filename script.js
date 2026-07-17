// TYPING EFFECT
const words = ["Kodluyor...", "Tasarlıyor...", "Yazıyor...", "Merak Ediyor...", "İnşa Ediyor..."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTextElement = document.getElementById("typing-text");

function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 150;

    if (!isDeleting && charIndex === currentWord.length) {
        // Wait at the end of the word
        typeSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // brief pause before next word
    }

    setTimeout(type, typeSpeed);
}

// CASSATE TAPE INTERACTION (PLAY/PAUSE)
const cassetteCard = document.querySelector(".cassette-card");
const spindles = document.querySelectorAll(".spindle");
const trackTitle = document.querySelector(".track-title");
let isPlaying = true;

if (cassetteCard) {
    cassetteCard.addEventListener("click", () => {
        isPlaying = !isPlaying;
        spindles.forEach(spindle => {
            if (isPlaying) {
                spindle.classList.add("spinning");
            } else {
                spindle.classList.remove("spinning");
            }
        });
        trackTitle.textContent = isPlaying 
            ? "Aktif debug yaparken dinleniyor..." 
            : "Müzik duraklatıldı. (Sessiz mod)";
    });
}

// FLOATING SKILLS PHYSICS SIMULATION ON CANVAS
const canvas = document.getElementById("skills-canvas");
const container = document.getElementById("skills-container");

if (canvas && container) {
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = container.offsetWidth);
    let height = (canvas.height = container.offsetHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = container.offsetWidth;
        height = canvas.height = container.offsetHeight;
    });

    const skillsData = [
        { name: "C#", bg: "#ffffff", border: "#800827" },
        { name: "C", bg: "#ffffff", border: "#FF477E" },
        { name: "C++", bg: "#ffffff", border: "#3A0007" },
        { name: "Flutter", bg: "#ffffff", border: "#5C061C" },
        { name: ".NET Core", bg: "#ffffff", border: "#FF85A1" },
        { name: "MS SQL", bg: "#ffffff", border: "#800827" },
        { name: "SQLite", bg: "#ffffff", border: "#FF477E" },
        { name: "Dart", bg: "#ffffff", border: "#3A0007" },
        { name: "Git & GitHub", bg: "#ffffff", border: "#5C061C" },
        { name: "JavaScript", bg: "#ffffff", border: "#FF85A1" },
        { name: "Agile / Scrum", bg: "#ffffff", border: "#800827" },
        { name: "HTML5 & CSS3", bg: "#ffffff", border: "#FF477E" },
        { name: "Web API", bg: "#ffffff", border: "#3A0007" },
        { name: "Firebase", bg: "#ffffff", border: "#5C061C" },
        { name: "WPF", bg: "#ffffff", border: "#FF85A1" }
    ];

    class SkillBubble {
        constructor(name, bg, border) {
            this.name = name;
            this.bg = bg;
            this.border = border;
            this.paddingX = 20;
            this.paddingY = 10;
            ctx.font = "bold 15px 'Space Grotesk', sans-serif";
            const metrics = ctx.measureText(this.name);
            this.w = metrics.width + this.paddingX * 2;
            this.h = 36; // Constant bubble height
            
            // Random start position within boundaries
            this.x = Math.random() * (width - this.w - 40) + 20;
            this.y = Math.random() * (height - this.h - 40) + 20;
            
            // Random speed vector
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            
            this.isDragging = false;
        }

        update(mouse) {
            if (this.isDragging) {
                this.x = mouse.x - this.w / 2;
                this.y = mouse.y - this.h / 2;
                this.vx = 0;
                this.vy = 0;
                return;
            }

            // Move bubble
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off left/right walls
            if (this.x <= 5) {
                this.x = 5;
                this.vx = -this.vx * 0.9;
            } else if (this.x + this.w >= width - 5) {
                this.x = width - this.w - 5;
                this.vx = -this.vx * 0.9;
            }

            // Bounce off top/bottom walls
            if (this.y <= 5) {
                this.y = 5;
                this.vy = -this.vy * 0.9;
            } else if (this.y + this.h >= height - 5) {
                this.y = height - this.h - 5;
                this.vy = -this.vy * 0.9;
            }

            // Cursor Repulsion Force
            if (mouse.x && mouse.y) {
                const bubbleCenterX = this.x + this.w / 2;
                const bubbleCenterY = this.y + this.h / 2;
                const dx = bubbleCenterX - mouse.x;
                const dy = bubbleCenterY - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const repelDist = 150;

                if (dist < repelDist && dist > 10) {
                    const force = (repelDist - dist) / repelDist;
                    // Push away from mouse
                    this.vx += (dx / dist) * force * 0.5;
                    this.vy += (dy / dist) * force * 0.5;
                }
            }

            // Apply friction/drag so they don't accelerate infinitely
            this.vx *= 0.98;
            this.vy *= 0.98;

            // Keep a minimum crawl speed
            const currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (currentSpeed < 0.2) {
                this.vx = (Math.random() - 0.5) * 0.6;
                this.vy = (Math.random() - 0.5) * 0.6;
            }
            
            // Limit maximum speed
            const maxSpeed = 5;
            if (currentSpeed > maxSpeed) {
                this.vx = (this.vx / currentSpeed) * maxSpeed;
                this.vy = (this.vy / currentSpeed) * maxSpeed;
            }
        }

        draw() {
            ctx.save();
            
            // 1. Draw Retro brutalist shadow offset
            ctx.fillStyle = "#800827";
            drawRoundedRect(ctx, this.x + 4, this.y + 4, this.w, this.h, 20);
            ctx.fill();

            // 2. Draw Main capsule sticker background
            ctx.fillStyle = this.bg;
            ctx.strokeStyle = this.border;
            ctx.lineWidth = 3;
            ctx.beginPath();
            drawRoundedRect(ctx, this.x, this.y, this.w, this.h, 20);
            ctx.fill();
            ctx.stroke();

            // 3. Draw text label
            ctx.fillStyle = "#3A0007";
            ctx.font = "bold 14px 'Space Grotesk', sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(this.name, this.x + this.w / 2, this.y + this.h / 2);

            ctx.restore();
        }

        contains(px, py) {
            return px >= this.x && px <= this.x + this.w && py >= this.y && py <= this.y + this.h;
        }
    }

    // Helper function for rounded rectangles in canvas
    function drawRoundedRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }

    // Instantiate bubbles
    const bubbles = skillsData.map(skill => new SkillBubble(skill.name, skill.bg, skill.border));

    // Mouse details
    const mouse = { x: null, y: null, isDown: false, draggedBubble: null };

    canvas.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
        if (mouse.draggedBubble) {
            mouse.draggedBubble.isDragging = false;
            mouse.draggedBubble = null;
        }
        mouse.isDown = false;
    });

    canvas.addEventListener("mousedown", () => {
        mouse.isDown = true;
        // Check if user clicked a bubble
        for (let bubble of bubbles) {
            if (bubble.contains(mouse.x, mouse.y)) {
                bubble.isDragging = true;
                mouse.draggedBubble = bubble;
                break;
            }
        }
    });

    canvas.addEventListener("mouseup", () => {
        mouse.isDown = false;
        if (mouse.draggedBubble) {
            mouse.draggedBubble.isDragging = false;
            mouse.draggedBubble = null;
        }
    });

    // Touch events for mobile compatibility
    canvas.addEventListener("touchmove", (e) => {
        if (e.touches.length > 0) {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.touches[0].clientX - rect.left;
            mouse.y = e.touches[0].clientY - rect.top;
        }
    });

    canvas.addEventListener("touchstart", (e) => {
        mouse.isDown = true;
        if (e.touches.length > 0) {
            const rect = canvas.getBoundingClientRect();
            const tx = e.touches[0].clientX - rect.left;
            const ty = e.touches[0].clientY - rect.top;
            mouse.x = tx;
            mouse.y = ty;
            for (let bubble of bubbles) {
                if (bubble.contains(tx, ty)) {
                    bubble.isDragging = true;
                    mouse.draggedBubble = bubble;
                    break;
                }
            }
        }
    });

    canvas.addEventListener("touchend", () => {
        mouse.isDown = false;
        if (mouse.draggedBubble) {
            mouse.draggedBubble.isDragging = false;
            mouse.draggedBubble = null;
        }
        mouse.x = null;
        mouse.y = null;
    });

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Update & draw each bubble
        bubbles.forEach((bubble) => {
            bubble.update(mouse);
            bubble.draw();
        });

        // Simple bubble collision response to avoid overlaps
        for (let i = 0; i < bubbles.length; i++) {
            for (let j = i + 1; j < bubbles.length; j++) {
                const b1 = bubbles[i];
                const b2 = bubbles[j];
                
                // Approximate bounding boxes/circles overlap
                const dx = (b1.x + b1.w / 2) - (b2.x + b2.w / 2);
                const dy = (b1.y + b1.h / 2) - (b2.y + b2.h / 2);
                const minDistW = (b1.w + b2.w) / 2;
                const minDistH = (b1.h + b2.h) / 2;

                if (Math.abs(dx) < minDistW && Math.abs(dy) < minDistH) {
                    // Overlap detected: bounce away slightly
                    const overlapX = minDistW - Math.abs(dx);
                    const overlapY = minDistH - Math.abs(dy);

                    if (overlapX < overlapY) {
                        const pushX = overlapX * 0.5 * (dx > 0 ? 1 : -1);
                        if (!b1.isDragging) b1.x += pushX;
                        if (!b2.isDragging) b2.x -= pushX;
                        b1.vx *= -0.8;
                        b2.vx *= -0.8;
                    } else {
                        const pushY = overlapY * 0.5 * (dy > 0 ? 1 : -1);
                        if (!b1.isDragging) b1.y += pushY;
                        if (!b2.isDragging) b2.y -= pushY;
                        b1.vy *= -0.8;
                        b2.vy *= -0.8;
                    }
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

// INITIATE TYPING EFFECT ON LOAD
document.addEventListener("DOMContentLoaded", () => {
    if (typingTextElement) {
        setTimeout(type, 1000);
    }
});

// INTERACTIVE STATS CARD REVEAL SOUND OR VIBRATION (MICRO INTERACTION)
const statsCards = document.querySelectorAll(".interactive-stat");
statsCards.forEach(card => {
    card.addEventListener("click", () => {
        // Toggle active visual highlight or tilt
        card.style.transform = "scale(0.97)";
        setTimeout(() => {
            card.style.transform = "scale(1)";
        }, 150);
        
        // Haptic feedback if supported by browser/device
        if (navigator.vibrate) {
            navigator.vibrate(30);
        }
    });
});

// ACTIVE STICKER NAV ELEMENT HIGHLIGHT BASED ON SCROLL
const sections = document.querySelectorAll("section");
const navStickers = document.querySelectorAll(".nav-sticker");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navStickers.forEach((sticker) => {
        sticker.classList.remove("active-nav");
        const href = sticker.getAttribute("href");
        if (href === `#${current}`) {
            sticker.style.background = "var(--color-primary)";
            sticker.style.color = "#ffffff";
            sticker.style.borderColor = "var(--color-accent)";
        } else {
            // reset styles
            sticker.style.background = "";
            sticker.style.color = "";
            sticker.style.borderColor = "";
        }
    });
});
