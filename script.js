// smooth scroll
function scrollToSection(id){
    document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

// contact
function sendMessage(e){
    e.preventDefault();
    alert("Message sent successfully!");
}
// AUTO YEAR
document.getElementById("year").innerText = new Date().getFullYear();

// SCROLL TO TOP
function scrollToTop(){
    window.scrollTo({top:0,behavior:"smooth"});
}