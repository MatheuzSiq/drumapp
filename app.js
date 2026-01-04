// let audio = new Audio('./sounds/snare.mp3')
// audio.play()

/** MEU CÓDIGO **/

// let botao = document.querySelectorAll('.drum')

// for(let i = 0; i < botao.length; i++){

//     botao[i].addEventListener('click', handleClick => {

//         nameClass = botao[i].name

//         console.log(nameClass)
        
//         let audio = new Audio('./sounds/' + nameClass + '.mp3')
//         audio.play()

//     })

// }


let botao = document.querySelectorAll('.drum')

for(let i = 0; i < botao.length; i++){

    botao[i].addEventListener('click', handleClick => {

        let buttonInnerHTML = botao[i].innerHTML
        
         makeSound(buttonInnerHTML)

         buttonAnimation(buttonInnerHTML)

    })

}


document.addEventListener('keydown', function(event){

    makeSound(event.key)

    buttonAnimation(event.key)

})


function makeSound(key){
    let audioName = ['tom-1', 'tom-2', 'tom-3', 'tom-4', 'snare', 'crash', 'kick']
    let audio

    switch (key) {
        case 'w':
            audio = new Audio('./sounds/' + audioName[0] + '.mp3') 
            break;

        case 'a':
            audio = new Audio('./sounds/' + audioName[1] + '.mp3')
            break;

        case 's':
            audio = new Audio('./sounds/' + audioName[2] + '.mp3') 
            break;

        case 'd':
            audio = new Audio('./sounds/' + audioName[3] + '.mp3') 
            break;

        case 'j':
            audio = new Audio('./sounds/' + audioName[4] + '.mp3') 
            break;

        case 'k':
            audio = new Audio('./sounds/' + audioName[5] + '.mp3') 
            break;

        case 'l':
            audio = new Audio('./sounds/' + audioName[6] + '.mp3') 
            break;
    
        default:
            return console.log('Tecla invalida!')
            break;
    }
        
    audio.play()
}


function buttonAnimation(currentKey){

    try {
        let activeButton = document.querySelector('.'+currentKey)

        activeButton.classList.add('pressed')

        setTimeout(function(){
            activeButton.classList.remove('pressed')
        }, 100)
    } catch (error) {
        return
    }

}