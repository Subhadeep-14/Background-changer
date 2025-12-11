alert("Let's fade into the world of colours...");
let a=prompt("Enter your name:");
const div1=document.getElementById('one');
confirm(`does Mr ${a} wants to continue?`);
div1.addEventListener('click',(e)=>
    {
        div1.style.backgroundColor="red";
        alert(`Welcome Mr ${a} to the world of colours`);
})
const div2=document.getElementById('two');
div2.addEventListener('click',(e)=>
    {
        div2.style.backgroundColor="yellow";
         alert(`Welcome Mr ${a} to the world of colours`);
})
const div3=document.getElementById('three');
div3.addEventListener('click',(e)=>
    {
        div3.style.backgroundColor="black";
         alert(`Welcome Mr ${a} to the world of colours`);
})