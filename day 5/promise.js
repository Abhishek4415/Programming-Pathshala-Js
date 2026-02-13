// console.log("start");
// const successData = (res) =>{
//     console.log("data :-",res);
// }
// const printYes = () =>{
//     console.log("yES");
//     res.json().then(successData);
// }

// const printNo = () =>{
//     console.log("no");
// }

// pr = window.fetch("https://dummyjson.com/products").then(printYes).catch(printNo);
// // console.log(pr)
// console.log("end");

const data = {
    imgUrl: "https://tse2.mm.bing.net/th/id/OIP.h6lj7H-QfzG_F2TyXicHqwHaD4?cb=defcache2defcache=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    name: "abhishek",
    batch: "2027",
    college: "krmu",
}



// const UserName = document.getElementById("name");
// const Batch = document.getElementById("batch");
// const College = document.getElementById("college");
// img.src = data.imgUrl;
// UserName.innerText = data.name;
// Batch.innerText = data.batch;
// College.innerText = data.college;

//dynamic card creation
const rootElement = document.getElementById("root");
//style
rootElement.style.border = "2px solid black";
rootElement.style.width = "250px";
rootElement.style.padding = "10px";
rootElement.style.margin = "10px";
rootElement.style.textAlign = "center";
rootElement.style.borderRadius = "8px";
rootElement.style.boxShadow = "2px 2px 8px rgba(0,0,0,0.2)";
rootElement.style.fontFamily = "Arial, sans-serif";
rootElement.style.backgroundColor = "yellow"

//create element
const imgElement = document.createElement("img"); 
const nameElement = document.createElement("p"); 
const batchElement = document.createElement("p"); 
const collegeElement = document.createElement("p"); 
// console.log(imgElement);
// console.log(nameElement) 
// const img = document.getElementById("img");
//assign ====================================
imgElement.src = data.imgUrl;
imgElement.style.width = "100%";
imgElement.style.borderRadius = "6px"
nameElement.innerText = data.name;
batchElement.innerText = data.batch;
collegeElement.innerText = data.college;
//append ======================================
rootElement.appendChild(imgElement);
rootElement.appendChild(nameElement);
rootElement.appendChild(batchElement);
rootElement.appendChild(collegeElement);


