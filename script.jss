function calculateFLAMES() {
    const name1 = document.getElementById('name1').value.trim().toLowerCase();
    const name2 = document.getElementById('name2').value.trim().toLowerCase();

    if (!name1 || !name2) {
        alert("Please enter both names.");
        return;
    }

    const flames = ['F', 'L', 'A', 'M', 'E', 'S'];
    let count = 0;

    // Remove spaces and count occurrences of each letter
    const combined = name1 + name2;
    const letterCount = {};

    for (let char of combined) {
        if (char !== ' ') {
            letterCount[char] = (letterCount[char] || 0) + 1;
        }
    }

    // Calculate the number of differing letters
    for (let char in letterCount) {
        count += letterCount[char];
    }

    // Determine the relationship
    let index = count % flames.length;
    if (index === 0) index = flames.length;

    const relationship = {
        'F': 'Friends',
        'L': 'Lovers',
        'A': 'Affectionate',
        'M': 'Marriage',
        'E': 'Enemies',
        'S': 'Siblings'
    };

    document.getElementById('result').textContent = `Relationship: ${relationship[flames[index - 1]]}`;
}
