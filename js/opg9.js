// Handle Google and Bing links in a single, simple loop
document.querySelectorAll('a[href="http://google.dk"], a[href="http://bing.com"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        if (link.href.includes('google')) {
            alert('Du bliver sendt til Google');
            location.href = link.href;
        } else if (link.href.includes('bing')) {
            if (confirm('Er du sikker på, at du vil besøge Bing?')) location.href = link.href;
        }
    });
});