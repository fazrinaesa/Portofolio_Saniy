const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const featuredEnd = content.indexOf('{/* VISUAL JOURNEY SECTION */}');
const visualJourneyStart = featuredEnd;
const visualJourneyEnd = content.indexOf('{/* PROJECTS SECTION */}');
const projectsStart = visualJourneyEnd;
const projectsEnd = content.indexOf('{/* Elegant Wavy Transition');

if (featuredEnd === -1 || visualJourneyEnd === -1 || projectsEnd === -1) {
    console.error("Could not find section boundaries!");
    process.exit(1);
}

const beforeFeature = content.substring(0, featuredEnd);
const visualJourneySection = content.substring(visualJourneyStart, visualJourneyEnd);
const projectsSection = content.substring(projectsStart, projectsEnd);
const afterProjects = content.substring(projectsEnd);

const newContent = beforeFeature + projectsSection + visualJourneySection + afterProjects.replace(
    '{/* Elegant Wavy Transition from projects to about */}',
    '{/* Elegant Wavy Transition from visual journey to about */}'
);

fs.writeFileSync('src/App.tsx', newContent);
console.log('Successfully swapped Visual Journey and Projects sections.');
