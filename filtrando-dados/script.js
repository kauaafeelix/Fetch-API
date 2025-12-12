const urlAPI = 'https://jsonplaceholder.typicode.com/comments';

fetch(urlAPI)
.then((response) =>{
    if(!response.ok) throw new Error("Erro em Buscar os Comentários");
    return response.json();
})
.then((data) =>{
    const comentarios = data.filter((comment) => 
    comment.body.includes("dolor")
);
console.log(comentarios);
})
.catch((error) =>{
    console.log("Erro: ", error.message);
});