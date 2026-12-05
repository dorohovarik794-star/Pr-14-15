window.addEventListener('click', function (event) {
    const action = event.target.dataset.action;

    if (action === 'plus' || action === 'minus') {
        const counterWrapper = event.target.closest('.counter-wrapper');
        const counter = counterWrapper.querySelector('[data-counter]');

        if (action === 'plus') {
            counter.innerText = ++counter.innerText;
        }

        if (action === 'minus') {
            if (parseInt(counter.innerText) > 1) {
                counter.innerText = --counter.innerText;
            }
        }
    }
});