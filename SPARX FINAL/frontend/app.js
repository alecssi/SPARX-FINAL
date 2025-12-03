// --- LIVE TIME FUNCTION ---
function updateLiveTime() {
    const now = new Date();
    
    // Format Date: "Wednesday, 12/03/2025"
    const options = { weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit' };
    const dateString = now.toLocaleDateString('en-US', options);

    // Format Time: "8:30 am - 9:30 am"
    const formatTime = (dateObj) => {
        let hours = dateObj.getHours();
        let minutes = dateObj.getMinutes();
        const ampm = hours >= 12 ? 'pm' : 'am';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0'+minutes : minutes;
        return hours + ':' + minutes + ' ' + ampm;
    };

    const startTime = formatTime(now);
    
    // Add 1 hour for end time
    const future = new Date(now.getTime() + 60*60000);
    const endTime = formatTime(future);

    const timeString = `${startTime} - ${endTime}`;

    // Update DOM elements
    document.querySelectorAll('.dynamic-date').forEach(el => el.textContent = dateString);
    document.querySelectorAll('.dynamic-time').forEach(el => el.textContent = timeString);
}

// --- MAP INITIALIZATION ---
let map = null;

function initMap() {
    if (map !== null) return; // Prevent re-init

    // Coordinates centered on Golden Country Homes / BatStateU area
    const lat = 13.7840;
    const lng = 121.0750;

    map = L.map('map-container').setView([lat, lng], 17);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
    }).addTo(map);

    // Define Points on specific streets from the map screenshot
    const locations = [
        // BSU Alangilan Campus (Approximate center)
        { name: "BSU - Alangilan Campus", lat: 13.7845, lng: 121.0745 },
        // Mars Street (Right/East side of campus)
        { name: "Parking Lot 1 (Mars St)", lat: 13.7852, lng: 121.0765 },
        // Mercury Street (Top/North side)
        { name: "Parking Lot 2 (Mercury St)", lat: 13.7865, lng: 121.0735 },
        // Neptune Street (Right near campus entrance)
        { name: "Parking Lot 3 (Neptune St)", lat: 13.7848, lng: 121.0755 }
    ];

    locations.forEach(loc => {
        const marker = L.marker([loc.lat, loc.lng]).addTo(map);
        marker.bindPopup(`
            <b>${loc.name}</b><br>
            Available<br>
            <button class="popup-btn" onclick="nav('screen-confirm')">Book Here</button>
        `);
    });
}

// --- NAVIGATION LOGIC ---
function nav(screenId) {
    // Update time whenever navigating to a ticket-related screen
    if(screenId === 'screen-confirm' || screenId === 'screen-reserve-success' || screenId === 'screen-cancel-confirm') {
        updateLiveTime();
    }

    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => {
        s.classList.remove('active-screen');
        s.style.display = 'none';
    });

    const target = document.getElementById(screenId);
    if(target) {
        target.style.display = 'flex';
        requestAnimationFrame(() => {
            target.classList.add('active-screen');
        });
        target.scrollTop = 0;
        if (target.querySelector('.scroll-content')) {
            target.querySelector('.scroll-content').scrollTop = 0;
        }
    }
}

// --- TAB SWITCH LOGIC ---
function switchTab(mode) {
    const listTab = document.getElementById('tab-list');
    const mapTab = document.getElementById('tab-map');
    const viewList = document.getElementById('view-list');
    const viewMap = document.getElementById('view-map');

    if (mode === 'list') {
        listTab.classList.add('active');
        mapTab.classList.remove('active');
        listTab.style.background = '#5100FF'; listTab.style.color = 'white';
        mapTab.style.background = 'white'; mapTab.style.color = 'black';
        
        viewList.style.display = 'block';
        viewMap.style.display = 'none';
    } else {
        mapTab.classList.add('active');
        listTab.classList.remove('active');
        mapTab.style.background = '#5100FF'; mapTab.style.color = 'white';
        listTab.style.background = 'white'; listTab.style.color = 'black';

        viewList.style.display = 'none';
        viewMap.style.display = 'block';

        // Initialize Map on first click
        initMap();
        // Refresh map size
        setTimeout(() => { map.invalidateSize(); }, 100);
    }
}