function searchBible() {
    const ref = document.getElementById('bibleRef').value.trim();
    const resultDiv = document.getElementById('searchResult');

    if (ref === "") {
        resultDiv.innerHTML = "Please enter a Bible reference (e.g., John 3:16)";
        return;
    }

    // Simple demo passages — you can replace with real API later
    const demoPassages = {
        "john 3:16": "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
        "psalm 23:1": "The Lord is my shepherd; I shall not want.",
        "romans 8:28": "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
        "philippians 4:13": "I can do all this through him who gives me strength."
    };

    const key = ref.toLowerCase();
    if (demoPassages[key]) {
        resultDiv.innerHTML = `<strong>${ref}</strong><br>“${demoPassages[key]}”`;
    } else {
        resultDiv.innerHTML = `🙏 ${ref} — Open your Bible or check spelling. (Try: John 3:16, Psalm 23:1)`;
    }
}