// Login

document.getElementById("loginForm")?.addEventListener("submit", function(e){

e.preventDefault();

let voter=document.getElementById("voterId").value;
let pass=document.getElementById("password").value;

if(voter=="1234" && pass=="admin")
{
window.location="vote.html";
}
else
{
alert("Invalid Login");
}

});

// Initialize vote counts

if(localStorage.getItem("Rahul")==null)
{
localStorage.setItem("Rahul",0);
localStorage.setItem("Priya",0);
localStorage.setItem("Arjun",0);
}

// Vote Function

function vote(candidate)
{

let count=parseInt(localStorage.getItem(candidate));

count++;

localStorage.setItem(candidate,count);

alert("Vote Successfully Cast for "+candidate);

}

// Show Results

function showResult()
{

let r=localStorage.getItem("Rahul");

let p=localStorage.getItem("Priya");

let a=localStorage.getItem("Arjun");

alert(
"Voting Results\n\n"+
"Rahul : "+r+"\n"+
"Priya : "+p+"\n"+
"Arjun : "+a
);

}