// SafeNet - Cyberbullying Prevention and Online Safety

document.addEventListener("DOMContentLoaded", () => {
	
	const menuButton = document.querySelector(".menu-toggle");
	const navMenu = document.querySelector(".nav-links");

	if (menuButton && navMenu) {
		menuButton.addEventListener("click", () => {
			const isOpen = navMenu.classList.toggle("active");
			menuButton.setAttribute("aria-expanded", String(isOpen));
		});
	}

	// Close mobile menu after clicking a link
	document.querySelectorAll(".nav-links a").forEach(link => {
		link.addEventListener("click", () => {
			navMenu?.classList.remove("active");
			menuButton?.setAttribute("aria-expanded", "false");
		});
	});

	// Smooth scrolling for same-page links
	document.querySelectorAll('a[href^="#"]').forEach(link => {
		link.addEventListener("click", event => {
			const target = document.querySelector(link.getAttribute("href"));

			if (target) {
				event.preventDefault();
				target.scrollIntoView({
					behavior: "smooth",
	block: "start"
				});
			}
		});
	});

	// Back-to-top button
	const backToTop = document.querySelector("#backToTop");

	if (backToTop) {
		window.addEventListener("scroll", () => {
			backToTop.classList.toggle("show", window.scrollY > 300);
		});

		backToTop.addEventListener("click", () => {
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		});
	}

	// Cyberbullying Awareness Quiz
	const quizForm = document.querySelector("#quizForm");
	const quizResult = document.querySelector("#quizResult");

	if (quizForm && quizResult) {
		quizForm.addEventListener("submit", event => {
			event.preventDefault();

			const questions = quizForm.querySelectorAll(
				'input[type="radio"]:checked'
			);

			if (questions.length === 0) {
				quizResult.textContent = "Please answer the quiz first.";
				return;
			}

			const correctAnswers = ["b", "a", "c"];
			let score = 0;

			questions.forEach((answer, index) => {
				if (answer.value === correctAnswers[index]) {
					score++;
				}
			});

			quizResult.textContent =
				`You scored ${score} out of ${correctAnswers.length}! ` +
				(score === correctAnswers.length
					? "Excellent! You know how to stay safe online."
					: "Keep learning how to protect yourself and others online.");
		});
	}

	// Current year in footer
	const yearElement = document.querySelector("#currentYear");

	if (yearElement) {
		yearElement.textContent = new Date().getFullYear();
	}

	// Contact form demonstration
	const contactForm = document.querySelector("#contactForm");

	if (contactForm) {
		contactForm.addEventListener("submit", event => {
			event.preventDefault();
			alert("Thank you for reaching out to SafeNet!");
			contactForm.reset();
		});
	}
});
