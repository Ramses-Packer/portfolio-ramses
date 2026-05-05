// 
document.addEventListener('DOMContentLoaded', () => {

    //-------------------------------------------------------------------------
    // Typing Animation (calls typeSubtile in the typeName function with a delay)
    //-------------------------------------------------------------------------

    // Selects the name element
    const nameTarget = document.querySelector('.name-title');

    // The name phrase
    const namePhrase = 'Ramses Packer';

    // Tracks the character within the name phrase
    let nameCharIndex = 0;

    // Sets how fast each character is typed in milliseconds
    const nameTypeSpeed = 80;

    // Types out the name one character at a time
    function typeName() {

        // Adds one character to the end
        nameTarget.textContent = namePhrase.substring(0, nameCharIndex + 1);
        nameCharIndex++;

        // Stops when the name is fully typed out
        if (nameCharIndex === namePhrase.length) {

            // Pauses then starts the subtitle animation
            setTimeout(typeSubtitle, 600);
            return;
        }

        // Continues typing at the designated speed
        setTimeout(typeName, nameTypeSpeed);
    }

    // Clears the name element so it starts empty
    nameTarget.textContent = '';

    // Runs the name animation
    typeName();

    //-------------------------------------------------------------------------
    // Typing Animation - Subtitle
    //-------------------------------------------------------------------------

    // Selects the subtitle element
    const subtitleTarget = document.querySelector('.desc-title');

    // The subtitle phrase
    const subtitlePhrase = 'IT | Student | Computer Science Major';

    // Tracks the character within the subtitle phrase
    let subtitleCharIndex = 0;

    // Sets how fast each character is typed in milliseconds
    const subtitleTypeSpeed = 80;

    // Types out the subtitle one character at a time
    function typeSubtitle() {

        // Adds one character to the end
        subtitleTarget.textContent = subtitlePhrase.substring(0, subtitleCharIndex + 1);
        subtitleCharIndex++;

        // Stops when the subtitle is fully typed out
        if (subtitleCharIndex === subtitlePhrase.length) {
            return;
        }

        // Continues typing at the designated speed
        setTimeout(typeSubtitle, subtitleTypeSpeed);
    }

    // Clears the subtitle element so it starts empty
    subtitleTarget.textContent = '';

    //-------------------------------------------------------------------------
    // Show / Hide Project Cards
    //-------------------------------------------------------------------------

    // Finds all the project titles
    const titles = document.querySelectorAll('.project-contents h3');

    // Loops through each title to listen for a click
    titles.forEach(title => {
        title.addEventListener('click', () => {
            // Finds the container (project-contents) that holds this title
            const container = title.parentElement;
            
            // Toggles the 'active' class on that container for the CSS code to implement
            container.classList.toggle('active');
            
            // Logs to console so you can see it working in the browser inspector
            console.log("Toggled active class for: " + title.innerText);
        });
    });

    // Fetches the visitor count from the server and displays it on the page
    fetch('/visitors')
    .then(res => res.json())
    .then(data => {
        document.getElementById('visitor-count').textContent = data.count;
    });
    
});