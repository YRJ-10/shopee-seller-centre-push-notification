document.getElementById('testBtn').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const sidebar = document.querySelector('.sidebar-panel');
            if (!sidebar) {
                alert("Sidebar tidak ditemukan!");
                return;
            }

            // Elemen Invisible
            const testDiv = document.createElement('div');
            testDiv.innerText = "TEST NOTIF"; 
            
            // Styling agar benar-benar tidak terlihat & tidak merusak layout
            testDiv.style.cssText = `
                position: absolute;
                width: 0;
                height: 0;
                opacity: 0;
                pointer-events: none;
            `;

            sidebar.appendChild(testDiv);
            
            // Hapus setelah 1 detik
            setTimeout(() => testDiv.remove(), 1000);
        }
    });
});