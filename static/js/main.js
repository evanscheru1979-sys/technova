// ---------- Mobile menu ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

// ---------- Helper: send JSON to the backend ----------
async function postJSON(url, data) {
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return res.json();
}

// ---------- Load projects from the database ----------
const projectGrid = document.getElementById("projectGrid");
if (projectGrid) {
    fetch("/api/projects")
        .then((res) => res.json())
        .then((projects) => {
            projectGrid.innerHTML = "";
            projects.forEach((p) => {
                const card = document.createElement("div");
                card.className = "project-card";

                const title = document.createElement("h3");
                title.textContent = p.title;

                const desc = document.createElement("p");
                desc.textContent = p.description;

                const link = document.createElement("a");
                link.href = p.link;
                link.textContent = "View Project \u2192";

                card.append(title, desc, link);
                projectGrid.appendChild(card);
            });
        })
        .catch(() => {
            projectGrid.innerHTML = '<p class="muted">Could not load projects.</p>';
        });
}

// ---------- Contact form ----------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = document.getElementById("contactMsg");
        try {
            const result = await postJSON("/api/contact", {
                name: document.getElementById("cName").value,
                email: document.getElementById("cEmail").value,
                message: document.getElementById("cMessage").value,
            });
            if (result.ok) {
                msg.textContent = "Thanks! Your message was sent.";
                contactForm.reset();
            } else {
                msg.textContent = result.error || "Something went wrong.";
            }
        } catch (err) {
            msg.textContent = "Could not send. Try again.";
        }
    });
}

// ---------- Newsletter form ----------
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
    newsletterForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = document.getElementById("newsletterMsg");
        try {
            const result = await postJSON("/api/subscribe", {
                email: document.getElementById("newsletterEmail").value,
            });
            if (result.ok) {
                msg.textContent = "Subscribed. Thank you!";
                newsletterForm.reset();
            } else {
                msg.textContent = result.error || "Something went wrong.";
            }
        } catch (err) {
            msg.textContent = "Could not subscribe. Try again.";
        }
    });
}
