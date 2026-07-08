const nameInp = document.querySelector("#Name")
const list = document.querySelector("#list")
const removetudo = document.querySelector("#removetudo")
const contar_tarefa = document.querySelector("#contagem_tarefa")
atualizarCont()


function send()
{
  
const text = nameInp.value.trim().toUpperCase();
const li = document.createElement("li")


//verificar se no input esta vazio
if(text === "")
  {
    alert("Vazio")
    return;
  }

if(verificarLista(text))//verificar se ja existe o item na lista
{
  return;
}

//Adicionando o conteudo a lista
const span = document.createElement("span")
span.textContent = text
li.appendChild(span)

CriarBtnExcluir(li)

list.appendChild(li)

//Botão excluir

atualizarCont()
nameInp.value = "";
nameInp.focus();


}// fim da função send


function verificarLista(text)
{
  for(const item of list.children)
  {
  const span = item.querySelector("span")
  if(span.textContent === text)
  {
    alert("Objeto existente")
    nameInp.value = "";
    return true;
  }
}
return false
}

function CriarBtnExcluir(li)
{
  const btnExluir = document.createElement("button")
  btnExluir.textContent = "Excluir"
  li.appendChild(btnExluir)
  btnExluir.addEventListener("click", function()
{
  li.remove();
  atualizarCont()
})
}


function Contador()
{
 return list.children.length
  
}

function atualizarCont()
{
  contar_tarefa.textContent = "Tarefas: "+ Contador();

}

