// Expanded list of good fortunes
const goodFortunes = [
    "You will find unexpected joy in small things.",
    "A great adventure is on your horizon.",
    "Someone from your past will bring you good news.",
    "You will soon embark on a journey of self-discovery.",
    "An exciting opportunity awaits you.",
    "Happiness comes when you least expect it.",
    "You will achieve success in your endeavors.",
    "A mysterious stranger will impact your life in a meaningful way.",
    "Good fortune is coming your way soon.",
    "Your kindness will be rewarded tenfold.",
    "A dream you have will soon come true.",
    "You will receive good news in the next few days.",
    "Your efforts will be recognized and rewarded.",
    "A long-lost friend will reconnect with you.",
    "You will find money in an unexpected place.",
    "Someone special will confess their feelings to you.",
    "Your next idea will bring you great success.",
    "A wonderful surprise is waiting for you this week.",
    "Your hard work will soon pay off in a big way.",
    "An exciting journey is coming your way.",
    "You will have an amazing day tomorrow.",
    "Love and happiness will find their way to you.",
    "Something you lost will be returned to you soon.",
    "An opportunity to travel will come your way.",
    "Your kindness will bring unexpected rewards.",
    "You will meet someone who will change your life for the better.",
    "A wish you make will soon come true.",
    "Success is right around the corner for you.",
    "A promotion or raise is coming your way.",
    "You will accomplish something you once thought impossible.",
    "Happiness will follow you wherever you go today.",
    "Your good deeds will come back to bless you.",
    "You will soon celebrate a great achievement.",
    "An old friend will bring you joyful news.",
    "Someone will do something incredibly kind for you.",
    "You will be admired for your wisdom and kindness.",
    "A new passion will ignite your soul.",
    "A lucky break will change your life.",
    "Today is the start of something amazing for you."
];

// Expanded list of bad fortunes
const badFortunes = [
    "You will lose something important to you soon.",
    "An old mistake will come back to haunt you.",
    "Beware of someone who smiles too much around you.",
    "A series of unfortunate events will test your patience.",
    "You will experience an embarrassing moment in public.",
    "Someone is keeping a dark secret from you.",
    "You may face betrayal from someone close.",
    "The next decision you make will have unexpected consequences.",
    "A storm is coming, both literally and metaphorically.",
    "You will soon regret something you say today.",
    "Someone you trust will disappoint you.",
    "An unexpected bill will cause financial stress.",
    "You will face an awkward conversation soon.",
    "A minor injury may slow you down in the next few days.",
    "A small mistake will lead to a big problem.",
    "A secret you are hiding may be revealed.",
    "Be cautious with your words—someone is easily offended.",
    "You will lose a valuable item if you are not careful.",
    "Your patience will be tested by someone close to you.",
    "A misunderstanding will cause tension with a friend.",
    "An opportunity you were excited for will be delayed.",
    "You will feel overwhelmed by responsibilities soon.",
    "A difficult challenge lies ahead of you.",
    "Someone will try to deceive you.",
    "Your confidence will be shaken by an unexpected event.",
    "A promise someone made to you will be broken.",
    "Something you were looking forward to will not go as planned.",
    "Beware of gossip—it may turn against you.",
    "A small inconvenience will ruin your day if you let it.",
    "You will receive unexpected bad news soon.",
    "Be cautious in your travels—minor delays ahead.",
    "A friend will reveal something shocking about themselves.",
    "Something precious to you may break soon.",
    "An awkward encounter will leave you speechless.",
    "You will have to make a difficult decision soon.",
    "Your words will be misinterpreted, leading to trouble.",
    "A forgotten responsibility will catch up to you.",
    "Be careful who you trust with your secrets."
];

// Variable to track the last fortune given
let lastFortune = "";

function tellFortune() {
    const name = document.getElementById("nameInput").value.trim();
    const output = document.getElementById("fortuneOutput");

    if (name === "") {
        output.innerHTML = "<p style='color: red;'>Please enter your name to receive your fortune!</p>";
        return;
    }

    // Randomly decide if the fortune is good or bad (50% chance)
    const isGoodFortune = Math.random() < 0.5;
    const fortuneList = isGoodFortune ? goodFortunes : badFortunes;
    
    let randomFortune;
    do {
        randomFortune = fortuneList[Math.floor(Math.random() * fortuneList.length)];
    } while (randomFortune === lastFortune); // Ensure it's not the same as last time

    lastFortune = randomFortune; // Store the last given fortune

    // Choose a color based on the type of fortune
    const fortuneColor = isGoodFortune ? "green" : "red";

    // Create the fortune message
    output.innerHTML = `<p class="fortune" style="color: ${fortuneColor};"><strong>${name}</strong>, your fortune is: <em>"${randomFortune}"</em></p>`;

    // Trigger animation after a short delay
    setTimeout(() => {
        document.querySelector(".fortune").classList.add("show");
    }, 100);
}