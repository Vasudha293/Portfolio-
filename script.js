
    // Back to Top logic
    const btn = document.getElementById("backToTop");
    window.onscroll = () => {
      btn.style.display = window.scrollY > 200 ? "block" : "none";
    };
    btn.onclick = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Animate skills
    window.addEventListener("load", () => {
      document.querySelectorAll(".skill-bar-fill").forEach(bar => {
        const width = bar.style.width;
        bar.style.width = "0";
        setTimeout(() => {
          bar.style.width = width;
        }, 200);
      });
    });

    const backToTop = document.getElementById('backToTop');
window.onscroll = () => {
  backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
};

backToTop.onclick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
 
 

    // Contact Form Submission

  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        formMessage.innerHTML = '<div class="alert alert-success">Thank you! Your message has been sent.</div>';
        form.reset();
      } else {
        formMessage.innerHTML = '<div class="alert alert-danger">Oops! Something went wrong. Please try again.</div>';
      }
    }).catch(() => {
      formMessage.innerHTML = '<div class="alert alert-danger">Network error. Please check your connection.</div>';
    });
  });

