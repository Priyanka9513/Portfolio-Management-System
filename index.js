// ========== Floating Nav========== //
const floatingNavs = document.querySelectorAll('.floating__nav a')

const removeActiveClass = () => {
    floatingNavs.forEach(nav => {
        nav,classList.remove('active')
    })
}

floatingNavs.forEach(nav => {
    nav.addEventListener('click', () => {
        removeActiveClass();
        nav.classList.add('active')
    })
})

// ========== Resume========== //
const resumeRight = document.querySelector('.resume__right')
const experienceContent = `
<h4>Experience</h4>
                <p>
                     I have five years experience in IT company. As a software developer.
                </p>
                <ul>
                    <li>
                        <h6>2018 - 2019</h6>
                        <h5>Intern</h5>
                        <p>Mobile Telecom Company</p>
                    </li> <li>
                        <h6>2019 - 2021</h6>
                        <h5>Freelance Web Design</h5>
                        <p>Fiverr and Upwork</p>
                    </li>
                    <li>
                        <h6>2021 - 2022</h6>
                        <h5>Frontend Developer</h5>
                        <p>MTn Ghana</p>
                    </li>
                    <li>
                        <h6>2022 - 2024</h6>
                        <h5>FullStack Freelancer</h5>
                        <p>Self Employed</p>
                    </li>
                </ul>
       
`
const experienceBtn = document.querySelector('.experience__btn')
experienceBtn.addEventListener('click', () => {
    resumeRight.innerHTML = experienceContent;
    resumeRight.className.add = 'resume__right'
    experienceBtn.classList.add('primary')
    // remove classes from other buttons
    aboutBtn.classList.remove('primary')
    skillsBtn.classList.remove('primary')
    educationBtn.classList.remove('primary')
})
// set experience content as the default content for resume right whenpage loads
resumeRight.innerHTML = experienceContent;

// education
const educationBtn = document.querySelector('.education__btn');
const educationContent = ` <h4>Education</h4>
      <p>I have completed my masters course.</p>
      <ul>
        <li>
            <h5>College Education</h5>
            <p>
                A collection of materials that showcase an educator's teaching effectiveness and career.
            </p>
        </li>
        <li>
            <h5>Frontend Education</h5>
            <p>
                The process of learning how to design and implement the user-facing aspects of website.
            </p>
        </li>
        <li>
            <h5>Backend Education</h5>
            <p>
                The process of learning how to build and manage the servser-side elements of web applications.
            </p>
        </li>
      </ul> `

      educationBtn.addEventListener('click', () => {
        resumeRight.innerHTML = educationContent;
        resumeRight.classList.add('education')
        educationBtn.classList.add('primary')
        // remove classes from other buttons
         aboutBtn.classList.remove('primary')
         skillsBtn.classList.remove('primary')
         experienceBtn.classList.remove('primary')
      })

      //skills
      const skillsContent =  `<h4>Skills</h4>
      <P>I have a basic knowledege about programming languages.</P>
      <ul>
                <li ><img src="./assets/react.webp" alt="ReactJS Logo"></li>
                <li ><img src="./assets/next.png" alt="NextJs Logo"></li>
                <li ><img src="./assets/tailwind.png" alt="Tailwind Logo"></li>
                <li ><img src="./assets/prisma.png" alt="Prisma Logo"></li>
                <li ><img src="./assets/mongo.jpg" alt="MongoDB Logo"></li>
                <li ><img src="./assets/jwt.png" alt="JWT Logo"></li>
                <li ><img src="./assets/node.png" alt="NodeJS Logo"></li>
               </ul>
               `
     
      const skillsBtn = document.querySelector('.skills__btn')
      skillsBtn.addEventListener('click', () => {
        resumeRight.innerHTML = skillsContent;
        resumeRight.className = 'resume__right skills'
        skillsBtn.classList.add("primary")
        // remove classes from other buttons
        aboutBtn.classList.remove('primary')
        experienceBtn.classList.remove('primary')
        experienceBtn.classList.remove('primary')

      })

      //about me
      const aboutContent = `<h4>About Me</h4>
               <p>I have worked in an IT company for 5 years as a software developer. </p>
               <ul>
                <li>
                    <h6>Name:</h6>
                    <h5>Aarav</h5>
                </li>
                <li>
                    <h6>Experience:</h6>
                    <h5>6+ years</h5>
                </li><li>
                    <h6>Email:</h6>
                    <h5>aarav95@gmail.com</h5>
                </li>
                <li>
                    <h6>Nationality:</h6>
                    <h5>Indian</h5>
                </li><li>
                    <h6>Languages:</h6>
                    <h5>English</h5>
                </li>
                <li>
                    <h6>Phone:</h6>
                    <h5>+233557097546</h5>
                </li>
                <li>
                    <h6>LinkedIn:</h6>
                    <h5>@yourhandler</h5>
                </li>
               </ul>` 
               
     const aboutBtn = document.querySelector('.about__btn') 
     aboutBtn.addEventListener('click', () => {
        resumeRight.innerHTML = aboutContent;
        resumeRight.className = "resume__right about"
        aboutBtn.classList.add("primary")
        // remove classes from other buttons
        skillsBtn.classList.remove('primary')
        experienceBtn.classList.remove('primary')
        experienceBtn.classList.remove('primary')

     })         



      