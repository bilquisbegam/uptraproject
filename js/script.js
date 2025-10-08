const navbarToggler = document.querySelector(".navbar-toggler");
const navbarCollapse = document.querySelector(".navbar-collapse");
let checked=false;

navbarToggler.addEventListener("click",()=>{
    console.log("i am clicked");
    if(checked===true){
        navbarCollapse.style.display ="none";
        checked=false;
    }else{
       navbarCollapse.style.display ="block";
        checked=true;
        console.log(checked);  
    }
}
)