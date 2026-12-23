import './style.css'


const app = document.querySelector<HTMLDivElement>('#app')!


app.innerHTML = `

<nav class="navbar">

<h2>
IRON FITNESS
</h2>


<ul>

<li data-section="home">
Home
</li>


<li data-section="about">
About
</li>


<li data-section="plans">
Programs
</li>


<li data-section="gallery">
Gallery
</li>


<li data-section="trainers">
Trainers
</li>


<li data-section="contact">
Contact
</li>


</ul>

</nav>




<section class="hero" id="home">


<div class="hero-content">


<h1>
IRON FITNESS
</h1>


<h2>
Transform Your Body.
Transform Your Life.
</h2>


<p>
Premium equipment, expert trainers, and a community that pushes you to become stronger every day.
</p>



<div class="hero-buttons">


<button class="joinBtn" data-plan="Premium">
Join Membership
</button>


<button class="viewBtn" data-section="plans">
View Programs
</button>


</div>


</div>


</section>





<section class="about" id="about">


<h2>
About Us
</h2>


<p>

Iron Fitness provides professional training,
modern equipment and a motivating environment
to help you reach your fitness goals.

</p>


</section>





<section class="plans" id="plans">


<h2>
Membership Plans
</h2>



<div class="cards">



<div class="card">

<h3>
Basic
</h3>

<h4>
Rs. 3000 / Month
</h4>

<ul class="features">

<li>✓ Gym Access</li>

<li>✓ Locker Facility</li>

<li>✓ Equipment Access</li>

</ul>


<button class="joinBtn" data-plan="Basic">
Join Now
</button>


</div>





<div class="card featured">
<span class="badge">
MOST POPULAR
</span>


<h3>
Premium
</h3>


<h4>
Rs. 5000 / Month
</h4>


<ul class="features">

<li>✓ Personal Trainer</li>

<li>✓ Diet Plan</li>

<li>✓ Progress Tracking</li>

<li>✓ Priority Support</li>

</ul>


<button class="joinBtn" data-plan="Premium">
Join Now
</button>


</div>





<div class="card">


<h3>
Elite
</h3>


<h4>
Rs. 8000 / Month
</h4>


<ul class="features">

<li>✓ Full Package</li>

<li>✓ VIP Support</li>

<li>✓ Personal Coaching</li>

<li>✓ Custom Fitness Plan</li>

</ul>


<button class="joinBtn" data-plan="Elite">
Join Now
</button>


</div>



</div>


</section>


`
// ===============================
// MORE WEBSITE SECTIONS
// ===============================


app.insertAdjacentHTML(

"beforeend",

`

<section class="gallery" id="gallery">


<h2>
Gallery
</h2>


<div class="gallery-images">

<img 
src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
alt="Gym">

<img 
src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e"
alt="Workout">

<img 
src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f"
alt="Training">

</div>

</section>





<section class="trainers" id="trainers">


<h2>
Our Trainers
</h2>



<div class="trainer-cards">


<div class="trainer-card">

<h3>
Alex
</h3>

<p>
Strength Coach
</p>

</div>



<div class="trainer-card">

<h3>
Mike
</h3>

<p>
Fitness Trainer
</p>

</div>



<div class="trainer-card">

<h3>
John
</h3>

<p>
Nutrition Expert
</p>

</div>



</div>


</section>





<section class="contact" id="contact">


<h2>
Join Iron Fitness Today
</h2>


<p>
Ready to start your fitness journey? Contact us and become part of our gym community.
</p>


<div class="contact-info">


<p>
📞 Phone: 0300-0000000
</p>


<p>
✉ Email: ironfitness@email.com
</p>


<p>
📍 Location: Your Gym Address
</p>


</div>


<button class="joinBtn" data-plan="Premium">
Join Now
</button>


</section>

`

)// ===============================
// REGISTRATION PAGE
// ===============================


function openRegistration(plan: string) {
  history.pushState(
{page:"registration"},
"",
"#registration"
);


app.innerHTML = `


<div class="membership-page">


<h1>
IRON FITNESS
</h1>



<h2>
Membership Registration
</h2>




<input
id="nameInput"
type="text"
placeholder="Full Name"
/>




<input
id="phoneInput"
type="tel"
placeholder="Phone Number"
/>




<input
id="emailInput"
type="email"
placeholder="Email Address"
/>




<input
id="ageInput"
type="number"
placeholder="Age"
/>




<select id="planInput">


<option value="Basic">
Basic
</option>


<option value="Premium">
Premium
</option>


<option value="Elite">
Elite
</option>


</select>





<select id="genderInput">


<option value="Male">
Male
</option>


<option value="Female">
Female
</option>


</select>





<button id="registerBtn">

Register Membership

</button>




<button id="backBtn">

Back To Home

</button>



</div>


`;





const planInput =
document.querySelector<HTMLSelectElement>(
"#planInput"
);



if(planInput){

planInput.value = plan;

}




document
.querySelector("#backBtn")
?.addEventListener(

"click",

()=>{

location.reload();

}

);



}// ===============================
// BUTTON CONNECTIONS
// ===============================


const joinButtons =
document.querySelectorAll<HTMLButtonElement>(
".joinBtn"
);



joinButtons.forEach((button)=>{


button.addEventListener(

"click",

()=>{


const selectedPlan =
button.dataset.plan || "Premium";


openRegistration(selectedPlan);


}

);


});// ===============================
// REGISTRATION VALIDATION
// ===============================


document.addEventListener(

"click",

(event)=>{


const target =
event.target as HTMLElement;



if(
target.id !== "registerBtn"
){

return;

}




const name =
document.querySelector<HTMLInputElement>(
"#nameInput"
)?.value.trim() || "";



const phone =
document.querySelector<HTMLInputElement>(
"#phoneInput"
)?.value.trim() || "";



const email =
document.querySelector<HTMLInputElement>(
"#emailInput"
)?.value.trim() || "";



const age =
document.querySelector<HTMLInputElement>(
"#ageInput"
)?.value.trim() || "";



const plan =
document.querySelector<HTMLSelectElement>(
"#planInput"
)?.value || "";



const gender =
document.querySelector<HTMLSelectElement>(
"#genderInput"
)?.value || "";





if(
!name ||
!phone ||
!email ||
!age
){

alert(
"Please fill all fields."
);

return;

}





if(
!email.includes("@")
){

alert(
"Please enter a valid email."
);

return;

}





app.innerHTML = `


<div class="membership-page">


<h1>
✅ Registration Successful
</h1>



<h2>
Welcome ${name}
</h2>



<p>
Your ${plan} membership has been registered.
</p>



<p>
Gender: ${gender}
</p>



<p>
Our team will contact you soon.
</p>



<button id="homeBtn">

Back To Home

</button>



</div>


`;




document
.querySelector("#homeBtn")
?.addEventListener(

"click",

()=>{

location.reload();

}

);



}

);// ===============================
// NAVBAR SCROLL
// ===============================

const navItems =
document.querySelectorAll<HTMLLIElement>(".navbar li");


navItems.forEach((item)=>{

item.addEventListener("click",()=>{


const section =
item.dataset.section;


if(section){

document
.getElementById(section)
?.scrollIntoView({

behavior:"smooth"

});

}


});


});// ===============================
// IMAGE POPUP
// ===============================


const images =
document.querySelectorAll<HTMLImageElement>(
".gallery-images img"
);


images.forEach((image)=>{


image.addEventListener("click",()=>{


const popup =
document.createElement("div");


popup.className = "image-popup";


popup.innerHTML = `

<img src="${image.src}">

`;



document.body.appendChild(popup);



popup.addEventListener("click",()=>{

popup.remove();

});


});


});window.addEventListener("popstate", ()=>{

app.innerHTML = `

<nav class="navbar">

<h2>
IRON FITNESS
</h2>

<ul>

<li data-section="home">Home</li>
<li data-section="about">About</li>
<li data-section="plans">Programs</li>
<li data-section="gallery">Gallery</li>
<li data-section="trainers">Trainers</li>
<li data-section="contact">Contact</li>

</ul>

</nav>


<section class="hero" id="home">

<h1>
IRON FITNESS
</h1>

<p>
Build Strength. Build Confidence. Become Your Best.
</p>

<button class="joinBtn" data-plan="Premium">
Join Now
</button>

</section>


<footer class="footer">

<h1>
TEST FOOTER
</h1>

<p>
IRON FITNESS FOOTER IS WORKING
</p>

</footer>


`;
});window.onpopstate = () => {

location.reload();

};// ===============================
// VIEW PROGRAMS BUTTON
// ===============================

document
.querySelector(".viewBtn")
?.addEventListener(
"click",
()=>{

document
.getElementById("plans")
?.scrollIntoView({

behavior:"smooth"

});

}
);// ===============================
// ACTIVE NAVBAR LINK
// ===============================

const sections =
document.querySelectorAll("section");


const navLinks =
document.querySelectorAll<HTMLElement>(".navbar li");



window.addEventListener(
"scroll",
()=>{


let current = "";


sections.forEach((section)=>{


const sectionTop =
section.offsetTop - 150;


if(
scrollY >= sectionTop
){

current = section.id;

}


});



navLinks.forEach((link)=>{


link.style.color = "";


if(
link.dataset.section === current
){

link.style.color = "#ff2d2d";

}


});


});