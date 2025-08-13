// Dynamic content loader for partial HTML pages
const container = document.getElementById('content');  
const links = document.querySelectorAll('.nav a');     
let url = './partials/home.html';                      

// Load the given partial into #content
const loadContent = function (urlFeed) {
  fetch(urlFeed)
    .then(rsp => {
      if (rsp.ok) return rsp.text();
      throw new Error(rsp.status + ' ' + rsp.statusText);
    })
    .then(html => {
      container.innerHTML = html;
      const hero = container.querySelector('[data-hero]');
      if (hero) {
        document.querySelector('.masthead').style.backgroundImage =
          `url('${hero.getAttribute('data-hero')}')`;
      }
    })
    .catch(err => {
      container.innerHTML = '<p style="color:#c00">' + err.message + '</p>';
    });
};

loadContent(url); // Load default on page load

// Handle nav link click
const selectContent = function (evt) {
  evt.preventDefault();
  const href = this.getAttribute('href');
  loadContent(href);
  links.forEach(a => a.classList.remove('is-active'));
  this.classList.add('is-active');
};

links.forEach(a => a.addEventListener('click', selectContent));