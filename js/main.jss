// --- PAGE ROUTING ---
function switchPage(pageId) {
    try {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active-page'));
        
        const targetPage = document.getElementById('page-' + pageId);
        if (targetPage) {
            targetPage.classList.add('active-page');
            window.scrollTo(0, 0);
        }

        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => link.classList.remove('active'));
        const activeNav = document.getElementById('nav-' + pageId);
        if (activeNav) activeNav.classList.add('active');
    } catch (err) {
        console.error("Routing Error:", err);
    }
}

// --- OPEN SPECIFIC DEDICATED GAME PAGE ---
function openGamePage(gameId) {
    const banner = document.getElementById('game-detail-banner');
    const title = document.getElementById('game-detail-title');

    if (banner && title) {
        if (gameId === 'silent-noise') {
            banner.style.backgroundImage = "url('https://cdn.corenexis.com/f/0T1bgFlHLZU.png')";
            title.innerText = "SILENT NOISE PROLOGUE";
        } else if (gameId === 'speed-up') {
            banner.style.backgroundImage = "url('https://cdn.corenexis.com/f/QR27DNcnrY9.png')";
            title.innerText = "SPEED UP";
        } else if (gameId === 'speed-up-online') {
            banner.style.backgroundImage = "url('https://cdn.corenexis.com/f/rI87BPMbTsl.png')";
            title.innerText = "SPEED UP ONLINE";
        }
    }

    switchPage('game-detail');
}

// --- SEARCH MODAL TOGGLE ---
function toggleSearch() {
    const searchModal = document.getElementById('searchModal');
    if (searchModal) {
        searchModal.classList.toggle('active');
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const searchModal = document.getElementById('searchModal');
        if (searchModal) searchModal.classList.remove('active');
    }
});

// --- HERO CAROUSEL LOGIC ---
let currentSlide = 0;
let isPaused = false;
let slideInterval = setInterval(nextSlide, 5000);

function nextSlide() {
    if (isPaused) return;
    currentSlide = (currentSlide + 1) % 3;
    userSelectSlide(currentSlide);
}

function userSelectSlide(index) {
    currentSlide = index;
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');

    if (slides.length > 0 && indicators.length > 0) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));

        if (slides[index]) slides[index].classList.add('active');
        if (indicators[index]) indicators[index].classList.add('active');
    }
}

function toggleSliderPause() {
    isPaused = !isPaused;
    const pauseBtn = document.querySelector('.pause-btn');
    if (pauseBtn) {
        pauseBtn.innerText = isPaused ? '▶' : '❚❚';
    }
}

// --- SAFE YOUTUBE API INTEGRATION ---
let silentNoisePlayer, speedUpOnlinePlayer;

function onYouTubeIframeAPIReady() {
    if (typeof YT !== 'undefined' && YT.Player) {
        if (document.getElementById('silent-noise-trailer')) {
            silentNoisePlayer = new YT.Player('silent-noise-trailer', {
                events: {
                    'onReady': (event) => {
                        event.target.mute();
                        event.target.playVideo();
                    }
                }
            });
        }

        if (document.getElementById('trailer-iframe')) {
            speedUpOnlinePlayer = new YT.Player('trailer-iframe', {
                events: {
                    'onReady': (event) => {
                        event.target.mute();
                        event.target.playVideo();
                    }
                }
            });
        }
    }
}

function playSilentNoiseTrailer() {
    if (silentNoisePlayer && typeof silentNoisePlayer.unMute === 'function') {
        silentNoisePlayer.unMute();
        silentNoisePlayer.setVolume(100);
        silentNoisePlayer.seekTo(0);
        silentNoisePlayer.playVideo();
    }
}

function playTrailerWithAudio() {
    if (speedUpOnlinePlayer && typeof speedUpOnlinePlayer.unMute === 'function') {
        speedUpOnlinePlayer.unMute();
        speedUpOnlinePlayer.setVolume(100);
        speedUpOnlinePlayer.seekTo(0);
        speedUpOnlinePlayer.playVideo();
    }
}

function openDevLog(type) {
    alert("Opening Dev Log: " + type.toUpperCase());
}
// --- LIVE SEARCH SYSTEM ---
const searchableData = [
    { title: "SILENT NOISE PROLOGUE", category: "Game Title", page: "game-detail", gameId: "silent-noise" },
    { title: "SPEED UP", category: "Game Title", page: "game-detail", gameId: "speed-up" },
    { title: "SPEED UP ONLINE", category: "Game Title", page: "game-detail", gameId: "speed-up-online" },
    { title: "Nitra Launcher Download", category: "Software", page: "launcher" },
    { title: "Silent Noise : The Park Shift Prologue", category: "Release", page: "game-detail", gameId: "silent-noise" },
    { title: "Dev Diary #1 - Concept Art", category: "News & Press", page: "press" },
    { title: "Garage & Tuning Overhaul (Dev Log #04)", category: "Speed Up Update", page: "home" },
    { title: "Exploring The City Map", category: "World Reveal", page: "home" },
    { title: "Official Soundtrack Reveal", category: "Audio Deep Dive", page: "home" },
    { title: "Early Access Roadmap", category: "Roadmap", page: "home" },
    { title: "Crew Wars & High Stakes Events", category: "Multiplayer", page: "game-detail", gameId: "speed-up-online" },
    { title: "Press Kits & Media Contact", category: "Media", page: "press" },
    { title: "Customer Support & Tickets", category: "Support", page: "support" }
];

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '';

    if (query === '') return;

    const filtered = searchableData.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        resultsContainer.innerHTML = `<p style="color: #666; font-size: 13px;">No results found for "${query}"</p>`;
        return;
    }

    filtered.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'search-result-card';
        itemCard.style.cssText = 'padding: 15px; background: #0a0a0a; border: 1px solid #222; margin-bottom: 10px; cursor: pointer; transition: border-color 0.2s ease;';
        
        itemCard.innerHTML = `
            <div style="font-size: 10px; color: #d62828; font-weight: 800; margin-bottom: 4px;">${item.category.toUpperCase()}</div>
            <div style="font-size: 14px; font-weight: bold; color: #fff;">${item.title}</div>
        `;

        itemCard.onmouseover = () => itemCard.style.borderColor = '#d62828';
        itemCard.onmouseout = () => itemCard.style.borderColor = '#222';

        itemCard.onclick = () => {
            toggleSearch();
            if (item.gameId) {
                openGamePage(item.gameId);
            } else {
                switchPage(item.page);
            }
        };

        resultsContainer.appendChild(itemCard);
    });
}
// --- DEV LOG DYNAMIC ROUTING ---
const devLogsData = {
    'garage': {
        category: 'DEV LOG #04',
        title: 'Speed UP: The City Racer — Winter Rush Update',
banner: 'https://i.postimg.cc/kRJ3qNxd/speed-up-winter-update-screenshort.png',
intro: 'December brings a major milestone for Speed UP: The City Racer. This month, we are rolling out Winter Rush, our biggest seasonal update yet. Over the past few weeks, our focus has been on transforming the city\'s atmosphere, adding meaningful progression systems, and laying the groundwork for what comes next in the world of Speed UP.',
middleImg: 'https://i.postimg.cc/vmbFCGBH/speed-up-winter-update-ss.png',
body: [
    'A Winter Makeover for the Streets: The first thing you will notice when you load into the city is the atmosphere. We have given the game\'s graphics a subtle visual polish, refining how the streets and surroundings feel as you tear through the night. Alongside those visual improvements, the entire city has been dressed up for the season with winter and Christmas decorations. Whether you are cruising down main avenues or cutting through tight corners, the festive details give the map a fresh seasonal identity without losing its underground street-racing edge. Alongside the visual changes, we have also spent time optimizing performance under the hood so the experience runs smoother across the board.',
    'Your Safehouse & Two New Rides: Every street racer needs a place to call home, and in Winter Rush, we are introducing the Safehouse. It gives your progression a real anchor in the city and a dedicated space for your rides. Arriving alongside the Safehouse are two brand-new additions to the car roster: Shadow X and the Nishan GTC. Shadow X takes heavy inspiration from futuristic Japanese concept cars—sharp, low, and built to turn heads under city lights—while the Nishan GTC draws direct inspiration from the legendary GT-R, bringing aggressive styling and serious presence to the asphalt. To celebrate Christmas with the community, we have also put together a small seasonal task in the update: complete it, and Shadow X will be unlocked completely free and added straight to your garage.',
    'Time Trials & The Speed Coins Economy: Racing is at its best when every second counts, which is why Time Trials are finally arriving in Winter Rush. These events let you push your driving lines to the limit, test your car control against the clock, and master the city\'s layout without distractions. With new ways to compete comes a brand-new reward loop powered by Speed Coins. As you take on challenges and put in work on the streets, you will earn Speed Coins—giving every run real value and setting the stage for how you grow your garage going forward.',
    'Downtown Police Department & What Lies Ahead: The map itself is expanding with a brand-new unlocked location: the Downtown Police Department. Right now, the department is fully operational visually, adding a new layer of realism and presence to the city\'s downtown district. While it serves as a visual landmark in this update, it also hints at where we are taking the game next. In upcoming updates, you can expect things to heat up with dedicated police chase missions—and even the chance to switch sides, step into police cruisers, and hunt down criminals across the city.',
    'Seamless Open-World Flow, Auto-Save & Speed UP Online Prep: We wanted the overall flow of Speed UP: The City Racer to feel much more seamless, so we have overhauled the UI and removed the separate mode menu altogether. Everything now happens organically inside the open-world map—no extra menus pulling you out of the immersion. To make sure your hard work is always protected, we have also implemented a proper Auto-Save system that keeps your progress safely stored as you play. Finally, while you will not see it on the surface just yet, we have integrated a background dummy login system into this build—an early piece of infrastructure built specifically for Speed UP Online, which we aim to activate around our next major update.'
],
    },
    'map': {
        category: 'WORLD REVEAL',
        title: 'EXPLORING THE CITY MAP',
        banner: 'https://cdn.corenexis.com/f/QR27DNcnrY9.png',
        intro: 'Step inside the sprawling neon-lit streets and high-speed highways of our seamless open-world map. Designed from the ground up for high-stakes urban racing.',
        middleImg: 'https://cdn.corenexis.com/f/rI87BPMbTsl.png',
        body: 'Discover underground racing spots, evade law enforcement patrols, and compete across distinct city districts ranging from industrial docks to mountain highway passes.'
    },
    'soundtrack': {
        category: 'AUDIO DEEP DIVE',
        title: 'Daily Task & Speed Pass',
        banner: 'https://i.postimg.cc/qqnmxZKK/Daily-task-ui-for-webiste.png',
        intro: 'To keep you all engage we are introducing daily task system in the game with a speed pass. Daily task let you engage in the game by giving you rewards and diffrent type of task daily.',
        middleImg: 'https://i.postimg.cc/W12vtMRC/Poster-for-chrismas-for-speed-up-(1).png',
        body: 'We have also introduced the Speed Pass, a fast-paced progression system similar to a Battle Pass. Players can complete challenges, level up quickly, and unlock exciting rewards throughout the season. By progressing through the Speed Pass, players can even earn an exclusive Hyper Car. The Speed Pass is divided into two tiers: Free Tier - Available to all players at no cost. Earn rewards such as in-game currency, customization items, and other valuable bonuses as you progress. VIP Tier - Designed for premium players, the VIP Speed Pass unlocks additional exclusive rewards, premium customization items, extra currency, and special perks. VIP players can progress through both the Free and VIP reward tracks simultaneously, maximizing their rewards and earning the exclusive Hyper Car faster. Whether you are a free player or a VIP member, the Speed Pass offers plenty of opportunities to earn rewards and enhance your racing experience.'
    },
    'roadmap': {
        category: 'ROADMAP',
        title: 'EARLY ACCESS ROADMAP',
        banner: 'https://i.postimg.cc/tCxM9VXN/speed-up-ss-7.png',
        intro: 'Here is our production roadmap outlining upcoming milestones, closed beta testing schedules, and feature rollouts leading up to early access.',
        middleImg: 'https://i.postimg.cc/NYMfcfcF/speed-up-ss-6.png',
        body: 'Our upcoming phases will introduce ranked multiplayer leagues, expanded vehicle rosters, and community-created custom race events.'
    }
};

function openDevLog(logId) {
    const data = devLogsData[logId];
    if (!data) return;

    // Populate data into Dev Log template
    document.getElementById('devlog-category').innerText = data.category;
    document.getElementById('devlog-title').innerText = data.title;
    document.getElementById('devlog-banner').style.backgroundImage = `url('${data.banner}')`;
    document.getElementById('devlog-intro').innerText = data.intro;
    document.getElementById('devlog-middle-img').src = data.middleImg;
    document.getElementById('devlog-body').innerText = data.body;

    // Open Page
    switchPage('devlog-detail');
}
