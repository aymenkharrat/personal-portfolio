// Header and footer shared by all pages: edit them here once.
document.getElementById("site-header").innerHTML = `
  <nav>
    <ul>
      <li><a href="index.html">Home</a></li>
      <li class="has-dropdown">
        <button type="button">About</button>
        <ul class="dropdown">
          <li><a href="academic.html">Academic Background</a></li>
          <li><a href="skills.html">Skills</a></li>
          <li><a href="passions.html">Passions</a></li>
        </ul>
      </li>
      <li class="has-dropdown">
        <button type="button">Experience</button>
        <ul class="dropdown">
          <li><a href="experience.html">Experience</a></li>
          <li><a href="events.html">Events &amp; Training</a></li>
        </ul>
      </li>
      <li><a href="projects.html">Courses &amp; Projects</a></li>
      <li><a href="quiz.html">Quiz</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li><a href="testimonial.html">IIT Testimonial</a></li>
    </ul>
  </nav>`;

// Replace the links below with your own profiles; logos are in the images folder
document.getElementById("site-footer").innerHTML = `
  <div class="footer-inner">
    <div>
      <p class="footer-name">Aymen Kharrat</p>
      <p>Would you like to know more about me? You can visit my profiles on GitHub, LinkedIn, and Facebook.</p>
    </div>
    <ul class="footer-social">
      <li><a href="https://www.linkedin.com/in/aymen-kharrat-580083392/" aria-label="LinkedIn"><img src="images/linkedin.png" alt="" width="24" height="24"></a></li>
      <li><a href="https://github.com/aymenkharrat" aria-label="GitHub"><img src="images/github.png" alt="" width="24" height="24"></a></li>
      <li><a href="https://www.facebook.com/aymen.kharrat.2025" aria-label="Facebook"><img src="images/facebook.png" alt="" width="24" height="24"></a></li>
    </ul>
  </div>
  <p class="copyright">&copy; 2026 Aymen Kharrat. All Rights Reserved.</p>`;

// Highlight the link of the page that is open (and its menu title if it is in a dropdown)
let current = location.pathname.split("/").pop();
if (current === "") {
  current = "index.html";
}
const links = document.querySelectorAll("#site-header a");
for (let i = 0; i < links.length; i++) {
  if (links[i].getAttribute("href") === current) {
    links[i].classList.add("current");
    const menu = links[i].closest(".dropdown");
    if (menu) {
      menu.parentElement.querySelector("button").classList.add("current");
    }
  }
}
