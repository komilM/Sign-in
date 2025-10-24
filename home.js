let id=document.querySelector(".id");
let password=document.querySelector(".password");
let nextBtn=document.querySelector(".login-btn");

nextBtn.addEventListener('click', () =>{
    if(id.value==="Komil" && password.value==="1234"){
        window.location.href="./home.html";
    } else {
        alert("Login failed");
    }
});