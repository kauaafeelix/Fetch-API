const urlAPI = 'https://jsonplaceholder.typicode.com/posts/1';

fetch(urlAPI)
.then((response)=>{
    if(!response.ok)throw new Error("Erro ao Buscar Dados");
    return response.json();

})
.then((data)=>{
        console.log(data.title);
    })
.catch((error)=>{
    console.log("Erro: ", error.message);
});