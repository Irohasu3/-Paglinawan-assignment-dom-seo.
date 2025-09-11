

document.addEventListener('DOMContentLoaded', function() {
    
    const dynamicText = document.getElementById('dynamic-text');
    const changeTextBtn = document.getElementById('change-text-btn');
    const addAnimeBtn = document.getElementById('add-anime-btn');
    const removeItemBtn = document.getElementById('remove-item-btn');
    const animeList = document.getElementById('anime-list');

    
    const welcomeMessages = [
        "Welcome to my hobby page!",
        "Discover the world of anime with me!",
        "Join me on this incredible anime adventure!",
        "Explore the never-ending ideas of anime!",
        "Dive into the colorful universe of animation!"
    ];

    
    const animeOptions = [
        "Dr. Stone - Science meets adventure",
        "Frieren: Beyond Journey's End - A touching tale of immortality and friendship",
        "Yuru Camp - Relaxing outdoor adventures",
        "Umamusume Pretty Derby - Horse racing with a twist",
        "About the Movement of the Earth - Philosophical sci-fi journey ",
        "Shangri La Frontier - Virtual reality gaming action",
        "Fate Series - Epic fantasy battles about heroism",
        "Reincarnated as a Slime - Unique isekai adventure",
        "Jujutsu Kaisen - Modern supernatural action",
        "Mushoku Tensei - A fresh take on the isekai genre"
    ];

    let messageIndex = 0;
    let animeIndex = 0;

    
    changeTextBtn.addEventListener('click', function() {
        messageIndex = (messageIndex + 1) % welcomeMessages.length;
        dynamicText.textContent = welcomeMessages[messageIndex];
    });

    
    addAnimeBtn.addEventListener('click', function() {
        if (animeIndex < animeOptions.length) {
            const newListItem = document.createElement('li');
            newListItem.textContent = animeOptions[animeIndex];
            animeList.appendChild(newListItem);
            animeIndex++;
        } else {
            
            animeIndex = 0;
            const newListItem = document.createElement('li');
            newListItem.textContent = animeOptions[animeIndex];
            animeList.appendChild(newListItem);
            animeIndex++;
        }
    });

    
    removeItemBtn.addEventListener('click', function() {
        const listItems = animeList.querySelectorAll('li');
        if (listItems.length > 0) {
            
            animeList.removeChild(listItems[listItems.length - 1]);
        } else {
            
            const contentDivs = document.querySelectorAll('.content');
            if (contentDivs.length > 1) {
                contentDivs[contentDivs.length - 1].remove();
            }
        }
    });
});