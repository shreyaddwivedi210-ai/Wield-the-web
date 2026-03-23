const themeImages = {
    Family: 'https://images.unsplash.com',
    Mentor: 'https://images.unsplash.com',
    Historical: 'https://images.unsplash.com',
    Friend: 'https://images.unsplash.com',
    Colleague: 'https://images.unsplash.com',
    Leader: 'https://images.unsplash.com',
    Veteran: 'https://images.unsplash.com',
    Artist: 'https://images.unsplash.com',
    Scientist: 'https://images.unsplash.com',
    Healthcare: 'https://images.unsplash.com',
    Philanthropist: 'https://images.unsplash.com',
    Athlete: 'https://images.unsplash.com'
};

document.getElementById('payTributeBtn').onclick = function() {
    const cat = document.getElementById('category').value;
    const honoree = document.getElementById('honoreeName').value;
    const msg = document.getElementById('message').value;
    const author = document.getElementById('yourName').value;

    if (!honoree || !msg || !author) return alert("Please fill in the details.");

    // Fill Modal
    document.getElementById('displayCategory').innerText = cat;
    document.getElementById('displayHonoree').innerText = honoree;
    document.getElementById('displayDates').innerText = document.getElementById('lifeDates').value;
    document.getElementById('displayMessage').innerText = msg;
    document.getElementById('displayAuthor').innerText = author;
    document.getElementById('themeImg').style.backgroundImage = `url('${themeImages[cat]}')`;

    // Show Modal
    document.getElementById('tributeModal').classList.remove('hidden');
};

// Close Modal
document.querySelector('.close-btn').onclick = function() {
    document.getElementById('tributeModal').classList.add('hidden');
};
