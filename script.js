const navLinks = [
    {name: "home", href: "#home"},
    {name: "about", href: "#about"},
    {name: "skills", href: "#skills"},
    {name: "projects", href: "#project"},
    {name: "resume", href: "#resume"},
    {name: "contact", href: "#contact"},
    {name: "social media", href: "#socialmedia"}
];
const navRight = document.getElementById("nav-links");
navLinks.forEach(link => {
    const a = document.createElement("a");
    a.href = link.href;
    a.classList.add("a-element");
    a.textContent = link.name;
    navRight.appendChild(a);
});
const home = document.getElementById("home");
home.innerHTML = `
    <img src="pavan.jpg" alt="Pavan Kumar Reddy" class="home-img">
    <div class="paragraph">
        <h3 class="sur">HI, I'M PAVAN KUMAR REDDY POTTIPATI</h3>
    </div>
`;
const about = document.getElementById("about");
about.innerHTML = `
    <h1 class="card-description">About Me</h1>
    <p>I am Pavan Kumar Reddy from Kadapa, pursuing B-Tech at Annamacharya Institute of Technology and Sciences, Tirupati. 
    I completed intermediate at Narayana Junior College, Kadapa with 84.3%, and schooling at A.P.R School Mukkavaripalli. 
    My hobbies include reading books, playing games, and watching useful web series. I am quick to learn and collaborate well. 
    I am skilled in programming languages like Java, Python, HTML, and CSS.</p>
`;
const skills = document.getElementById("skills");
const skillList = ["Java", "Python", "HTML", "CSS"];
skills.innerHTML = `<h1 class="card-skills">Skills</h1>`;
const ul = document.createElement("ul");
ul.classList.add("card1-skills");
skillList.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    ul.appendChild(li);
});
skills.appendChild(ul);
const projects = [
    {
        title: "Banking System in Java",
        description: "A simple console-based banking system using Java OOP concepts.",
        link: "https://github.com/Pavankumar200302/Banking-system"
    },
    {
        title: "portfolio website",
        description: "create a basic portfolio website for represent my identity",
        link: "https://github.com/Pavankumar200302/CODSOFT/tree/main/task%201"
    },
    {
        title: "tourism website using html,css and bootstrap",
        description: "A simple tourist website for visiters",
        link: "https://github.com/Pavankumar200302/tourism-website"
    }
];
const projectSection = document.getElementById("project");
projectSection.innerHTML = `<h1 class="card-project">Projects</h1>`;
const projectList = document.createElement("div");
projectList.id = "project-list";
projects.forEach(project => {
    const card = document.createElement("div");
    card.classList.add("project-card");
    card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank">View Project</a>
    `;
    projectList.appendChild(card);
});
projectSection.appendChild(projectList);
const resume = document.getElementById("resume");
resume.innerHTML = `
    <h1 class="heading-resume">Resume</h1>
    <a href="Pavanresume.pdf"><button>Download Resume</button></a>
`;
const contact = document.getElementById("contact");
contact.innerHTML = `
    <h1 class="ser-contact">Contact Details</h1>
    <p>Pavan Kumar Reddy</p>
    <p>+91 9347894681</p>
    <p>pavankumarreddy3002@gmail.com</p>
`;
const socialmedia = document.getElementById("socialmedia");
const socials = [
    {link: "https://x.com/Pawankumaredii", icon: ""},
    {link: "https://www.linkedin.com/in/pottipati-pavan-kumar-reddy-590630299/", icon: "linkedin-icon.png"},
    {link: "https://www.youtube.com/@pavankumarreddy5287", icon: "youtube-icon.png"},
    {link: "https://github.com/Pavankumar200302", icon: "github-icon.png"}
];
socialmedia.innerHTML = "<h1>Social Media</h1>";
const socialDiv = document.createElement("div");
socialDiv.classList.add("sub-dai");
socials.forEach(s => {
    const a = document.createElement("a");
    a.href = s.link;
    a.target = "_blank";
    const img = document.createElement("img");
    img.src = s.icon;
    img.classList.add("social-icon");
    a.appendChild(img);
    socialDiv.appendChild(a);
});
socialmedia.appendChild(socialDiv);
