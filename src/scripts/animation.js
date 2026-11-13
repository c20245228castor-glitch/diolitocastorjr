import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = gsap.timeline({
	defaults: {
		duration: 0.8,
		ease: "power2.out",
	},
});

timeline
	.from("h1", { y: -40, opacity: 0 })
   
	.from("nav a", { y: -20, opacity: 0, stagger: 0.15 }, "-=0.4");

document.querySelector("#replayBtn")?.addEventListener("click", () => {
	timeline.restart();
});

const progressBar = document.querySelector("#progressBar");

if (progressBar) {
	gsap.set(progressBar, { scaleX: 0, transformOrigin: "left center" });

	ScrollTrigger.create({
		start: 0,
		end: "max",
		invalidateOnRefresh: true,
		onUpdate: (trigger) => gsap.set(progressBar, { scaleX: trigger.progress }),
		onRefresh: (trigger) => gsap.set(progressBar, { scaleX: trigger.progress }),
	});
}

ScrollTrigger.create({
	trigger: "#about",
	start: "top top",
	end: "+=300",
	pin: false,
	scrub: true,
	invalidateOnRefresh: true,
});

gsap.utils.toArray(".reveal").forEach((section) => {
	gsap.fromTo(
		section,
		{ y: 40, opacity: 0 },
		{
			y: 0,
			opacity: 1,
			duration: 0.8,
			ease: "power2.out",
			scrollTrigger: {
				trigger: section,
				start: "top 80%",
				toggleActions: "play none none reverse",
				invalidateOnRefresh: true,
			},
		},
	);
});
