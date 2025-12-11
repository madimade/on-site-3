let br=document.getElementById("r")
let bl=document.getElementById("l")
let item1=document.getElementById("item1")
let item2=document.getElementById("item2")
let item3=document.getElementById("item3")
let slid=1

   r.addEventListener("click",()=> {  
   if(slid===1){
   item1.style.display="none"
   item2.style.display="block"
   item3.style.display="none"
   slid=2
   }else if(slid===2){
    item1.style.display="none"
   item2.style.display="none"
   item3.style.display="block"
   slid=3
  }})
  
   l.addEventListener("click",()=> {
    if(slid===2){
      item1.style.display="block"
    item2.style.display="none"
    item3.style.display="none"
    slid=1
    }else if(slid===3){
      item1.style.display="none"
    item2.style.display="block"
    item3.style.display="none"
    slid=2
    }
  })
//  let menuItems =[ {
//   name : "lasal cheese",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$18.00",
//   img : "food1.png"
// },
// {
//   name : "JUMBO CRAB SHRIMP",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$24.00",
//   img : "food2.png"
// },
// {
//   name : "KOKTAIL JUCIE",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$12.00",
//   img : "food3.png"
// },
// {
//   name : "CAPO STEAK",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$60.00",
//   img : "food4.png"
// },
// {
//   name : "ORGANIC FRUIT SALAD",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$8.00",
//   img : "food5.png"
// },
// {
//   name : "CHEESE PIZZA",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$18.00",
//   img : "food6.png"
// },
// {
//   name : "KOFTA MEAT",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$40.00",
//   img : "food7.jpeg"
// },
// {
//   name : "SPANISH PIES",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$14.00",
//   img : "food8.jpeg"
// },
// {
//   name : "CHEESE TOST",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$6.00",
//   img : "food9.jpeg"
// },
// {
//   name : "FRUIT SALAD",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$14.00",
//   img : "food10.jpeg"
// },
// {
//   name : "CHICKEN SHAWARMA",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$20.00",
//   img : "food11.jpeg"
// },
// {
//   name : "MEGA CHEESE PIZZA",
//   desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lacinia mi quis euismod ultrices.",
//   price : "$30.00",
//   img : "food12.jpeg"
// }]
// --------------------------------------------------------------------------------------------
document.getElementById("form").addEventListener("submit", function (e) { 
  e.preventDefault(); 
 
  var name = document.getElementById("name").value.trim(); 
  var email = document.getElementById("email").value.trim(); 
  var subject = document.getElementById("subject").value.trim(); 
  var message = document.getElementById("message").value.trim(); 

  var nameError = document.getElementById("name-error"); 
  var emailError = document.getElementById("email-error"); 
  var subjectError = document.getElementById("subject-error"); 
  var messageError = document.getElementById("message-error"); 

  nameError.textContent = ""; 
  emailError.textContent = ""; 
  subjectError.textContent = ""; 
  messageError.textContent = ""; 

  var valid = true;  
  if (name === "") { 
    nameError.textContent = "Please enter your name."; 
    valid = false; 
  } else if (name.length < 3 || name.length > 15) { 
    nameError.textContent = "Name must be 3–15 characters."; 
    valid = false; 
  } 

  if (email === "") { 
    emailError.textContent = "Please enter your email."; 
    valid = false; 
  }

  if (subject === "" ) { 
    subjectError.textContent = "Subject must be talk"; 
    valid = false; 
  }else if(subject.length < 3){
    subjectError.textContent = "Subject must be at least 3 characters."; 
    valid=false;
  }

 if (message === "" ) { 
 messageError.textContent = "Message must be talk"; 
 valid = false; 
 }else if(message.length < 5){
  messageError.textContent = "Message must be at least 5 characters."; 
 valid = false; 
 }
});
// ---------------------------------------------------------------------
var BtnClose = document.getElementById("close"); 
var nextBtn = document.getElementById("next"); 
var prevBtn = document.getElementById("prev"); 
var BoxContainer = document.getElementById("boxContainer"); 
var boxItem = document.getElementById("boxItem"); 
var images = document.querySelectorAll(".img-gallery img"); 
var imagesArr = []; 
for (var h = 0; h < images.length; h++) { 
imagesArr.push(images[h]); 
} 
var currentIndex = 0; 
function showImage(index) { 
boxItem.style.backgroundImage = "url(" + imagesArr[index].src + ")"; 
} 
for (var j = 0; j < imagesArr.length; j++) { 
(function (j) { 
imagesArr[j].addEventListener("click", function () { 
BoxContainer.style.display = "flex"; 
currentIndex = j; 
showImage(currentIndex); 
}); 
})(j); 
} BtnClose.addEventListener("click", function () { 
BoxContainer.style.display = "none"; 
}); 
nextBtn.addEventListener("click", function () { 
currentIndex++; 
if (currentIndex === imagesArr.length) { 
currentIndex = 0; 
} 
showImage(currentIndex); 
}); 
prevBtn.addEventListener("click", function () { 
currentIndex--; 
if (currentIndex < 0) { 
currentIndex = imagesArr.length - 1; 
} 
showImage(currentIndex); 
}); 
BoxContainer.addEventListener("click", function (event) { 
if (event.target === BoxContainer) { 
BoxContainer.style.display = "none"; 
} 
}); 