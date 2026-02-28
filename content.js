let isCooldown = false;

// Monitor langsung aktif tanpa isReady/delay 5 detik
console.log("SHOPEE ALERT: Monitor Aktif Seketika.");

const observer = new MutationObserver((mutations) => {
    if (isCooldown) return;

    // Cek apakah ada elemen baru (titik merah/angka) yang masuk
    const hasChange = mutations.some(m => m.addedNodes.length > 0);
    
    // Cek pemicu tombol TEST NOTIF
    const isTestTrigger = mutations.some(m => 
        Array.from(m.addedNodes).some(node => node.innerText && node.innerText.includes("TEST NOTIF"))
    );

    if (hasChange) {
        if (document.hidden || isTestTrigger) {
            isCooldown = true;
            chrome.runtime.sendMessage({ type: 'notify_order' });
            
            // Jeda 5 detik hanya untuk mencegah spam notif berulang
            setTimeout(() => { isCooldown = false; }, 5000);
        }
    }
});

const checkExist = setInterval(() => {
    const sidebar = document.querySelector('.sidebar-panel');
    if (sidebar) {
        observer.observe(sidebar, { childList: true, subtree: true });
        clearInterval(checkExist);
    }
}, 500); // Cek setiap 0.5 detik agar lebih cepat terkunci