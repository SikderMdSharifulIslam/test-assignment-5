const API = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

let allIssues = [];


async function loadIssues(){

showLoader(true);

const res = await fetch(API);

const data = await res.json();

allIssues = data.data;

renderIssues(allIssues);

showLoader(false);

}


function renderIssues(issues){

const container = document.getElementById("issuesContainer");

container.innerHTML = "";

issues.forEach(issue => {

const border = issue.status === "open" ? "green" : "purple";

const card = `

<div class="issue-card"
style="border-top:4px solid ${border}"
onclick="openModal(${issue.id})">

<h3>${issue.title}</h3>

<p>${issue.description}</p>

<p>#${issue.id} by ${issue.author}</p>

<p>${issue.createdAt}</p>

</div>

`;

container.innerHTML += card;

});

}


function filterIssues(type){

const filtered = allIssues.filter(issue => issue.status === type);

renderIssues(filtered);

}


async function openModal(id){

const res = await fetch(
`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
);

const data = await res.json();

const issue = data.data;

document.getElementById("modalTitle").innerText = issue.title;
document.getElementById("modalDesc").innerText = issue.description;
document.getElementById("modalAuthor").innerText = issue.author;

document.getElementById("modal").style.display = "flex";

}


function closeModal(){

document.getElementById("modal").style.display = "none";

}


async function searchIssues(){

const text = document.getElementById("searchInput").value;

const res = await fetch(
`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`
);

const data = await res.json();

renderIssues(data.data);

}


function showLoader(show){

document.getElementById("loader").style.display =
show ? "block" : "none";

}


loadIssues();