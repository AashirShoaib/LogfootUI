function sendToPlayCanvas(type, value) {
    if (window.parent && window.parent.postMessage) {
        const message = {
            type: type,
            value: value
        };
        window.parent.postMessage(message, '*');
        console.log('Sent to PlayCanvas:', message);
    }
}


function updateDimensions() {  
    const length = document.getElementById('length').value;
    const width = document.getElementById('width').value;
    const app = document.getElementById('app');
    
    if (app && app.contentWindow) {
        const message = {
            type: 'dimensions',
            length: parseInt(length),
            width: parseInt(width)
        };
        app.contentWindow.postMessage(message, '*');
        console.log('Sent dimensions:', message);
    }
}
// Send initial dimensions on page load
window.addEventListener('load', function() {
    // Wait a moment for the iframe to load
    setTimeout(updateDimensions, 1000);
});

function toggleAssets() {
    const toggle = document.getElementById('assetToggle');
    const options = document.getElementById('assetOptions');
    const isVisible = toggle.checked;
    
    options.style.display = isVisible ? 'flex' : 'none';
    options.setAttribute('aria-hidden', !isVisible);
    toggle.setAttribute('aria-expanded', isVisible);

    sendToPlayCanvas('assetsToggle', isVisible);
}

