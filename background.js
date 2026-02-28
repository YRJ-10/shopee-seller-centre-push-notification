chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'notify_order') {
        chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icons/icon128.png',
            title: 'New Notification!',
            message: 'Check your seller page to see the details!',
            priority: 2,
            requireInteraction: true
        });
    }
});