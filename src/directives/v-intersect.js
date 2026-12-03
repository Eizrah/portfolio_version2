export default {
    mounted(el, binding) {
        const className = binding.value || 'animate-fade-in-up';
        const options = {
            root: null,
            threshold: 0,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    el.classList.add(className);
                    observer.unobserve(el);
                }
            });
        }, options);

        observer.observe(el);
        el._observer = observer;
    },
    unmounted(el) {
        if (el._observer) {
            el._observer.disconnect();
        }
    },
};
