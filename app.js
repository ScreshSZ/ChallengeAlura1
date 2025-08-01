// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.



let amigos = [];

const inputName = document.querySelector(".input-name")
const btnAdd = document.querySelector(".button-add")
const btnSorteo = document.querySelector(".button-draw")
const listaAmigos = document.querySelector(".name-list")
const resultadoLista = document.querySelector(".result-list")

btnSorteo.setAttribute("disabled", true)

btnAdd.addEventListener("click", ()=>{
    resultadoLista.textContent = ``
    const inputValue = inputName.value

    if(inputValue.length > 1){
        amigos.push(inputValue)
        
        const tareaElemento = document.createElement("li");
        tareaElemento.textContent = inputValue
        listaAmigos.appendChild(tareaElemento)
        btnSorteo.removeAttribute("disabled")
    }else{
        alert("Ingrese un nombre valido")
    }

    inputName.value = ""

})


btnSorteo.addEventListener("click", () =>{
    const amigoRandom = amigos[numeroRandom()]
    resultadoLista.textContent = `El amigo secreto sorteado es: ${amigoRandom}`
    btnSorteo.setAttribute("disabled", true)
    listaAmigos.textContent = ""
    amigos = []
    
})

const numeroRandom = () =>{
    return Math.floor(Math.random() * amigos.length - 1) + 1;
}



















