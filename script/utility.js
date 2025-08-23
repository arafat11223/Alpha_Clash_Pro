function hideElementById(elementId)
{
    const element=document.getElementById(elementId);
    element.classList.add("hidden");

}
function showelementbyid(elementId)
{
    const element=document.getElementById(elementId);
    element.classList.remove("hidden");
}
function setbgcolorById(elementId)
{
    const element=document.getElementById(elementId);
    element.classList.add("bg-orange-400");
    
}

function removebgcolorById(elementId)
{
    const element=document.getElementById(elementId);
    element.classList.remove("bg-orange-400");
}
function getElementTextById(elementId)
{
    const element = document.getElementById(elementId);
    const text = element.innerText;
    return text;
}
function getTextElementById(elementId)
{
    const element =document.getElementById(elementId);
    const elementValueText=element.innerText;
    const value=parseInt(elementValueText);
    return value;

}
function setTextElementById(elementId,value)
{
    const element=document.getElementById(elementId);
    element.innerText=value;
}
function getRandomAlphabet()
{
    // get or create an array alphabet
    const alphabetString='abcdefghijklmnopqrstuvwxyz';
    const alphabets=alphabetString.split('');
    // console.log(alphabets);
    // get a random index between 0 to 25
    const randomNumber=Math.random()*25;
    const index=Math.round(randomNumber);
    const alphabete=alphabets[index];
    // console.log(alphabete,index);
    return alphabete;
}