const getData = () =>{
    fetch("https://dummyjson.com/products?select=id,title,price,thumbnail")
    .then(sucessHandler)
    .catch(()=>{
        alert("something went wrong....")
    })
}

const sucessHandler = (res) =>{
    console.log("response :-" , res);
    res.json().then(renderUI);
    
}

const renderUI = (data) =>{
    console.log("data ---",data);
}

getData();  



