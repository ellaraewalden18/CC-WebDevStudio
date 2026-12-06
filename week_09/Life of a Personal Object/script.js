gsap.to('#demo', {
    backgroundColor: "#ff0000",
    scale: 3,
    scrollTrigger: {
        trigger: '#demo',
        start: "top 80%",
        end: "top 20%",
        scrub: true,
        markers: true,
    },
});