let from = document.querySelector("form")
let nameField = document.getElementById("name")
let emailFeild = document.getElementById("email")
let phoneFeild = document.getElementById("phone")
let passwordFeild = document.getElementById("password")
let cpasswordFeild = document.getElementById("cpassword")
let errorInfo = document.getElementById("error-info")
let passwordEye= document.getElementById("P_eye")
let cpasswordEye= document.getElementById("Cp_eye")

// $password show/hide
passwordEye.addEventListener("click",()=>{
    if(passwordFeild.type === "password" ){
        passwordFeild.type = "text";
        passwordEye.classList.replace("fa-eye","fa-eye-slash");
    }
    else{
        passwordFeild.type = "password";
        passwordEye.classList.replace("fa-eye-slash","fa-eye")
    }
})

// $cpassword show/hide
cpasswordEye.addEventListener("click",()=>{
    if(cpasswordFeild.type === "password"){
        cpasswordFeild.type = "text";
        cpasswordEye.classList.replace("fa-eye","fa-eye-slash")
    }
    else
    {
        cpasswordFeild.type = "password"
        cpasswordEye.classList.replace("fa-eye-slash","fa-eye")
    }
})
// $form submitted
from.addEventListener("submit",(e)=>{
    e.preventDefault()
    let name = nameField.value.trim()
    let email = emailFeild.value.trim()
    let phone = phoneFeild.value.trim()
    let password = passwordFeild.value
    let cpassword = cpasswordFeild.value
    errorInfo.innerHTML = " "
    errorInfo.style.color = "red"

    // # NameField Functionality
    if(name===""||name.length<3||name.length>8) {
        errorInfo.innerHTML="Name must be 3-8 characters"
        return
    }

    // #EmailField Functionality
    if(email === ""||!email.includes("@")||!email.endsWith(".com")){
        errorInfo.innerHTML = "Enter a valid email"
        return
    }
    // #Phone field Functionality
    if(phone.length!=10||isNaN(phone)){
        errorInfo.innerHTML="Check your phone Number"
        return
    }
    // #Password Field Functionality
    if(password.length < 3 || password.length > 8){
        errorInfo.innerHTML ="Password range between 3-8"
        return;
    }
    // #Cpassword Field Functionlity
    if(cpassword !=password){
        errorInfo.innerHTML ="Password range between 3-8"
        return;
    }

    errorInfo.innerHTML = " Registration Successful ✅"
    errorInfo.style.color ="green"
})
 