// Live Clock

function updateClock() {

    const now = new Date();

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    const date = now.toLocaleDateString('en-US', options);

    const time = now.toLocaleTimeString('en-US');

    document.getElementById("clock").innerHTML = `
        ${date}<br>${time}
    `;
}

updateClock();

setInterval(updateClock, 1000);


// Smooth Reveal Animation

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0px)";

        }

    });

});

document.querySelectorAll("section").forEach(section=>{

    section.style.opacity="0";

    section.style.transform="translateY(50px)";

    section.style.transition="1s";

    observer.observe(section);

});


// Navbar Background on Scroll

window.addEventListener("scroll",()=>{

    const nav=document.querySelector(".navbar");

    if(window.scrollY>50){

        nav.style.background="#131A22";

    }

    else{

        nav.style.background="#232F3E";

    }

});