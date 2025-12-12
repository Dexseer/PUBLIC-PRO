document.getElementById("hireBtn").addEventListener("click", () => {
    alert("Thank you for your interest! Contact me at: undexcer234@gmail.com");
});


const profilePic = document.getElementById("profilePic");
const introBox = document.getElementById("introBox");

profilePic.addEventListener("click", () => {
    introBox.classList.toggle("show");
});
