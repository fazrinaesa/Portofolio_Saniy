const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const featuredStart = content.indexOf('{/* FEATURED HIGHLIGHTS SECTION */}');
const projectsStart = content.indexOf('{/* PROJECTS SECTION */}');
const visualJourneyStart = content.indexOf('{/* VISUAL JOURNEY SECTION */}');
const aboutStart = content.indexOf('{/* ABOUT & DESIGNER INTUITION SECTION */}');

if (featuredStart === -1 || projectsStart === -1 || visualJourneyStart === -1 || aboutStart === -1) {
    console.error("Could not find section boundaries!");
    process.exit(1);
}

// Ensure the current order is Featured -> Projects -> Visual Journey -> About
if (!(featuredStart < projectsStart && projectsStart < visualJourneyStart && visualJourneyStart < aboutStart)) {
    console.error("The sections are not in the expected order. Expected: Featured -> Projects -> Visual Journey -> About");
    console.error(`Indices: Featured=${featuredStart}, Projects=${projectsStart}, Visual Journey=${visualJourneyStart}, About=${aboutStart}`);
    
    // Maybe they are Featured -> Visual Journey -> Projects? Which means it's already in the wanted order?
    if (featuredStart < visualJourneyStart && visualJourneyStart < projectsStart && projectsStart < aboutStart) {
        console.error("Wait, Visual Journey is already before Projects.");
    }
    
    // Check if about is before Experience, and so on...
    
    // Let's just output the current index order so we know.
    process.exit(1);
}

const beforeProjects = content.substring(0, projectsStart);
const projectsSection = content.substring(projectsStart, visualJourneyStart);
const visualJourneySection = content.substring(visualJourneyStart, aboutStart);
const afterVisualJourney = content.substring(aboutStart);

// We want: beforeProjects (which ends with Featured) + visualJourneySection + projectsSection + afterVisualJourney
const newContent = beforeProjects + visualJourneySection + projectsSection + afterVisualJourney;

fs.writeFileSync('src/App.tsx', newContent);
console.log('Successfully reordered sections: Featured -> Visual Journey -> Projects -> About');
