const inputHidden = document.getElementById('file-input');
const inputContainer = document.querySelector('.input-file');
const ticketPage = document.getElementById("ticket");
ticketPage.style.display = "none";

inputContainer.addEventListener("dragover", (e) => {
e.preventDefault();
inputContainer.classList.add("dragOver");
});

inputContainer.addEventListener("dragleave", (e) => {
e.preventDefault();
inputContainer.classList.remove("dragOver");
});

inputContainer.addEventListener("drop", (e) => {
e.preventDefault();
inputContainer.classList.remove("dragOver");
const file = e.dataTransfer.files[0];
checkFile(file); 
});

inputContainer.addEventListener('click', (e) => {
    e.stopImmediatePropagation();
    inputHidden.value = '';
    inputHidden.click();
});

const fileLimits = 500 * 1024;

let isValid = false;
let imageCheckisValid = false;
let nameCheckisValid = false;
let emailCheckisValid = false;
let gitUserCheckisValid = false;

const screen = window.innerWidth;
console.log(screen);

function checkFile(file) {
    if (!file) return;
    
    if (file.size > fileLimits) {

        console.log("entrou aqui");
        const previewImageContainer = document.getElementById('imageContainer');
        previewImageContainer.style.borderColor = "hsl(0, 0%, 100%, 0.1)";

        const previewContainer = document.getElementById('imageInput');
        previewContainer.src = "./assets/images/icon-upload.svg";
        previewContainer.classList.remove("selected-image"); 
        
        
        const fileInputHint = document.getElementById("file-inputHint");
        fileInputHint.innerText = "File too large. Please upload a photo under 500KB."
        fileInputHint.style.color = "hsl(7, 88%, 67%)";

        const hintLogo = document.getElementById("hintLogo");
        hintLogo.style.filter = "invert(62%) sepia(18%) saturate(5934%) hue-rotate(322deg) brightness(101%) contrast(92%)";
        return
    }
                
    const reader = new FileReader();
    reader.readAsDataURL(file);   
            
    reader.onload = (e) => {
        
        const fileInputMessage = document.getElementById('file-inputMessage');
        
        if(!document.getElementById('removeImageButton') && !document.getElementById('changeImageButton')){

            const removeImageButton = document.createElement('button');
            removeImageButton.textContent = 'Remove image';
            removeImageButton.id = "removeImageButton";
            removeImageButton.style.textDecoration = "underline";
            removeImageButton.style.textUnderlineOffset = "2px";

            const changeImageButton = document.createElement('button');
                changeImageButton.id = "changeImageButton";
                changeImageButton.textContent = 'Change image';
                
            inputContainer.appendChild(removeImageButton);
            inputContainer.appendChild(changeImageButton);

            
            if(fileInputMessage){
                fileInputMessage.style.display = "none";
            }
        }

        const previewContainer = document.getElementById('imageInput');
        previewContainer.src = e.target.result;
        previewContainer.classList.add("selected-image");

        const previewImageContainer = document.getElementById('imageContainer');
        previewImageContainer.style.borderColor = "hsl(0, 0%, 100%, 0.4)";
                    
        const fileInputHint = document.getElementById("file-inputHint");
        fileInputHint.innerText = "Upload your photo (JPG or PNG, max size: 500KB).";
        fileInputHint.style.color = "hsl(252, 6%, 83%)";
        const hintLogo = document.getElementById("hintLogo");
        hintLogo.style.filter = "none";

        const removeImageButton = document.getElementById('removeImageButton');

        console.log(removeImageButton);

        
        if(removeImageButton){
            removeImageButton.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                previewContainer.src = "./assets/images/icon-upload.svg";
                previewContainer.classList.remove("selected-image"); 
                previewImageContainer.style.borderColor = "hsl(0, 0%, 100%, 0.1)";
                const clickedButton = event.target;
                const nextSibling = clickedButton.nextElementSibling;
                clickedButton.remove();
                if(nextSibling){
                    nextSibling.remove();
                }
                console.log(fileInputMessage);
                if(fileInputMessage){
                    fileInputMessage.style.display = "block";
                }
                
            });
        }

        const changeImageButton = document.getElementById('changeImageButton');
        changeImageButton.addEventListener('click', (e) => {
            inputHidden.value = '';
            e.preventDefault();
            inputHidden.click();
            e.stopImmediatePropagation();
        });  
        const ticketUserImage = document.getElementById("ticketUserImage");
        ticketUserImage.src = e.target.result;

    };     
} 

document.getElementById('file-input').addEventListener('change', (event) => {
    var file = event.target.files[0];
    checkFile(file);
    console.log(file);
});

function imageCheck(){
    console.log("entrou no ImageCheck");
    const fileInputHint = document.getElementById("file-inputHint");
    console.log(inputHidden.value === "");
    
    if(inputHidden.value === "" || (inputHidden.value !== "" && fileInputHint.style.color === "rgb(245, 114, 97)")){
        const hintLogo = document.getElementById("hintLogo");
        hintLogo.style.filter = "invert(62%) sepia(18%) saturate(5934%) hue-rotate(322deg) brightness(101%) contrast(92%)";
        fileInputHint.style.color = "rgb(245, 114, 97)";
        imageCheckisValid = false;
    }
    else{
        imageCheckisValid = true;
    }
    console.log("saiu do ImageCheck IsValid = " + imageCheckisValid);
}

const nameInput = document.querySelector("#fullName");

const minNameLength = 5;
const maxNameLength = 25;

const emailInput = document.querySelector("#email");

const minEmailLength = 8;
const maxEmailLength = 35;

const gitUserInput = document.querySelector("#githubUsername");

const minGitHubUserLength = 3;
const maxGitHubUserLength = 35;

nameInput.addEventListener('input', function() {
    const inputValue = nameInput.value;
    const inputLength = inputValue.length;
    const nameLenghtErrorMessageContainer  = document.getElementById('nameLenghtErrorMessageContainer');
    const nameLenghtErrorMessage = document.getElementById('nameLenghtErrorMessage');

    if (inputLength < minNameLength) {
        // nameLenghtErrorMessage.style.display = "block";
        nameLenghtErrorMessage.textContent = `Input must be at least ${minNameLength} characters long.`;
    } else if (inputLength === maxNameLength) {
        console.log('entrou aqui')
        nameLenghtErrorMessageContainer.style.display = "flex";
        nameLenghtErrorMessage.textContent = `Input cannot exceed ${maxNameLength} characters.`;
    } else {
        nameLenghtErrorMessageContainer.style.display = "none";
        nameLenghtErrorMessage.textContent = ''; // Clear error message if valid
    }
});

emailInput.addEventListener('input', function() {
    const inputValue = emailInput.value;
    const inputLength = inputValue.length;
    const emailLenghtErrorMessageContainer  = document.getElementById('emailLenghtErrorMessageContainer');
    const emailLenghtErrorMessage = document.getElementById('emailLenghtErrorMessage');

    if (inputLength < minEmailLength) {
        emailLenghtErrorMessage.textContent = `Input must be at least ${minEmailLength} characters long.`;
    } else if (inputLength === maxEmailLength) {
        emailLenghtErrorMessageContainer.style.display = "flex";
        emailLenghtErrorMessage.textContent = `Input cannot exceed ${maxEmailLength} characters.`;
    } else {
        emailLenghtErrorMessageContainer.style.display = "none";
        emailLenghtErrorMessage.textContent = ''; // Clear error message if valid
    }
});

gitUserInput.addEventListener('input', function() {
    const inputValue = gitUserInput.value;
    const inputLength = inputValue.length;
    const gitHubUserLenghtErrorMessageContainer  = document.getElementById('gitHubUserLenghtErrorMessageContainer');
    const gitHubUserLenghtErrorMessage = document.getElementById('gitHubUserLenghtErrorMessage');

    if (inputLength < minGitHubUserLength) {
        gitHubUserLenghtErrorMessage.textContent = `Input must be at least ${minGitHubUserLength} characters long.`;
    } else if (inputLength === maxGitHubUserLength) {
        gitHubUserLenghtErrorMessageContainer.style.display = "flex";
        gitHubUserLenghtErrorMessage.textContent = `Input cannot exceed ${maxGitHubUserLength} characters.`;
    } else {
        gitHubUserLenghtErrorMessageContainer.style.display = "none";
        gitHubUserLenghtErrorMessage.textContent = ''; // Clear error message if valid
    }
});

function nameCheck(){
    console.log("entrou no nameCheck");
    const nameInput = document.querySelector("#fullName");
    console.log(nameInput.value.length);
    if(nameInput.value === '' || nameInput.value.length < 3 || nameInput.value.length > 25){
        
        const nameHint = document.getElementById("nameHint");
        nameHint.style.visibility = "visible";
        nameHint.style.marginBottom = "15px";

        var nameInputHint = document.getElementById("name-inputHint");
        nameInputHint.style.color = "hsl(7, 88%, 67%)";
        const hintNameLogo = document.getElementById("hintNameLogo");
        hintNameLogo.style.filter = "invert(62%) sepia(18%) saturate(5934%) hue-rotate(322deg) brightness(101%) contrast(92%)";
        nameInput.style.borderColor = "hsl(7, 88%, 67%)";
        if(nameInput.value.length > 25){
            nameInputHint.innerText = "Please enter a valid name. (Maximum 25 characters)";
        }else if(nameInput.value.length < 3){
            nameInputHint.innerText = "Please enter a valid name. (Minimum 3 characters)";
        }

        nameCheckisValid = false;
    }else{
        nameInput.style.borderColor = 'hsl(0, 0%, 100%, 0.5)';
        const nameHint = document.getElementById("nameHint");
        nameHint.style.visibility = "hidden";
        nameHint.style.marginBottom = "0px";
        nameCheckisValid = true;
    }
    const name = document.getElementById("name");
    name.innerHTML = nameInput.value;
    const ticketUserName = document.getElementById("ticketUserName");
    ticketUserName.innerHTML = nameInput.value;
    
    if(nameInput.value.length > 18 && screen < 768){
        ticketUserName.style.fontSize = "16px";
    }
    console.log("saiu do nameCheck IsValid = " + nameCheckisValid);
    
}

function emailCheck(){
    console.log("entrou no emailCheck")
    const emailInput = document.querySelector("#email");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailInput.value !== "" && emailRegex.test(emailInput.value.trim())){
        emailCheckisValid = true;
        const emailHint = document.getElementById("emailHint");
        emailHint.style.visibility = "hidden";
        emailHint.style.marginBottom = "0px";
        emailInput.style.borderColor = "hsl(0, 0%, 100%, 0.5)";
    }else{
        const emailHint = document.getElementById("emailHint");
        emailHint.style.visibility = "visible";
        emailHint.style.marginBottom = "15px";
        const emailInputHint = document.getElementById("email-inputHint");
        emailInputHint.style.color = "hsl(7, 88%, 67%)";
        const hintEmailLogo = document.getElementById("hintEmailLogo");
        hintEmailLogo.style.filter = "invert(62%) sepia(18%) saturate(5934%) hue-rotate(322deg) brightness(101%) contrast(92%)";
        emailInput.style.borderColor = "hsl(7, 88%, 67%)";
        emailCheckisValid = false;
    }
    const userEmail = document.getElementById("userEmail");
    userEmail.innerHTML = emailInput.value.toLowerCase();
    console.log("saiu do emailCheck IsValid = " + emailCheckisValid);
}

function gitUserCheck(){
    console.log("entrou no gitUserCheck");
    const gitUserInput = document.querySelector("#githubUsername");
    
    if(gitUserInput.value === '' || gitUserInput.value.length < 3){
        const gitUserHint = document.getElementById("gitUserHint");
        gitUserHint.style.visibility = "visible";
        gitUserHint.style.marginTop = "8px";
        gitUserHint.style.marginBottom = "15px";
        const gitUserInputHint = document.getElementById("gitUser-inputHint");
        gitUserInputHint.style.color = "hsl(7, 88%, 67%)";
        const hintGitUserLogo = document.getElementById("hintGitUserLogo");
        hintGitUserLogo.style.filter = "invert(62%) sepia(18%) saturate(5934%) hue-rotate(322deg) brightness(101%) contrast(92%)";
        gitUserInput.style.borderColor = "hsl(7, 88%, 67%)";
        gitUserCheckisValid = false;
    }else{
        const gitUserHint = document.getElementById("gitUserHint");
        gitUserHint.style.visibility = "hidden";
        gitUserHint.style.marginTop = "0px";
        gitUserHint.style.marginBottom = "0px";
        gitUserInput.style.borderColor = 'hsl(0, 0%, 100%, 0.5)';
        gitUserCheckisValid = true;
    }
    const ticketGithubUserName = document.getElementById("ticketGithubUserName");
    ticketGithubUserName.innerHTML = "@" + gitUserInput.value;
    ticketGithubUserName.innerHTML = ticketGithubUserName.innerHTML.replaceAll(" ", "");
    console.log("saiu do gitUserCheck IsValid = " + gitUserCheckisValid);
}

function submitValidation(){
    console.log("entrou no submitValidation");
    
    imageCheck();
    nameCheck();
    emailCheck();
    gitUserCheck();

    if(imageCheckisValid === true && nameCheckisValid === true && emailCheckisValid === true && gitUserCheckisValid === true){
        isValid = true;
        const ticketNumber = document.getElementById("ticket-number");
        ticketNumber.textContent = "#" + Math.floor(Math.random() * 100000);
    }

    console.log(isValid);

    if(isValid === true){
        const formPage = document.getElementById("form");
        formPage.style.display = "none";
        const ticketPage = document.getElementById("ticket");
        ticketPage.style.display = "block";
    }
}

const formSubmit = document.getElementById("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    submitValidation();
});