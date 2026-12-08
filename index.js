let characters=['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','S','Y','Z']
let numbers = [1,2,3,4,5,6,7,8,9,0]
let symbols =['|','<','>','.','?','/','!','@','#','$','%','^','&','*','(',')']

let generateButton = document.getElementById('generate-button')
let newPassword1El = document.getElementById('password1')
let newPassword2El = document.getElementById('password2')
let count1=Math.floor((Math.random()*characters.length))
let count2=Math.floor((Math.random()*characters.length))
let count3=Math.floor((Math.random()*characters.length))
let count4=Math.floor((Math.random()*characters.length))
let count5=Math.floor((Math.random()*characters.length))
let number1=Math.floor((Math.random()*numbers.length))
let number2=Math.floor((Math.random()*numbers.length))
let number3=Math.floor((Math.random()*numbers.length))
let number4=Math.floor((Math.random()*numbers.length))
let number5=Math.floor((Math.random()*numbers.length))
let symbol1=Math.floor((Math.random()*symbols.length))
let symbol2=Math.floor((Math.random()*symbols.length))
let symbol3=Math.floor((Math.random()*symbols.length))
let symbol4=Math.floor((Math.random()*symbols.length))
let symbol5=Math.floor((Math.random()*symbols.length))
let count11=Math.floor((Math.random()*characters.length))
let count12=Math.floor((Math.random()*characters.length))
let count13=Math.floor((Math.random()*characters.length))
let count14=Math.floor((Math.random()*characters.length))
let count15=Math.floor((Math.random()*characters.length))
let number11=Math.floor((Math.random()*numbers.length))
let number12=Math.floor((Math.random()*numbers.length))
let number13=Math.floor((Math.random()*numbers.length))
let number14=Math.floor((Math.random()*numbers.length))
let number15=Math.floor((Math.random()*numbers.length))
let symbol11=Math.floor((Math.random()*symbols.length))
let symbol12=Math.floor((Math.random()*symbols.length))
let symbol13=Math.floor((Math.random()*symbols.length))
let symbol14=Math.floor((Math.random()*symbols.length))
let symbol15=Math.floor((Math.random()*symbols.length))

generateButton.addEventListener('click',function randomPassword(){
  
 newPassword1El.textContent=characters[count1]+symbols[symbol1]+numbers[number1]+characters[count2]+symbols[symbol2]+numbers[number2]+characters[count3]+symbols[symbol3]+numbers[number3]+characters[count3]+symbols[symbol3]+numbers[number3]+characters[count4]+symbols[symbol4]+numbers[number4]+characters[count5]+symbols[symbol5]+numbers[number5]
 
newPassword2El.textContent=characters[count11]+symbols[symbol11]+numbers[number11]+characters[count12]+symbols[symbol12]+numbers[number12]+characters[count3]+symbols[symbol3]+numbers[number3]+characters[count14]+symbols[symbol14]+numbers[number14]+characters[count15]+symbols[symbol15]+numbers[number15]
  


   
})



