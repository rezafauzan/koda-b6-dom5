const hamburger = document.getElementById('hamburger')
const navbar = document.querySelector('nav')

hamburger.addEventListener('click',
    () => {
        navbar.classList.toggle('show')
    }
)