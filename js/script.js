let $=document
let enteractivities=$.querySelector('input')
let mainbox=$.querySelector('.container')
let colores=$.querySelectorAll('.color')
 colores.forEach(function(color){
    color.addEventListener('click',function(event){
        let choosecolor=event.target.style.backgroundColor
        enteractivities.style.backgroundColor=choosecolor
          
    })
         
    })
function plus(){
     
      if(enteractivities.value){
      let newactivities=$.createElement('div')
     newactivities.className='boxactivities'
     let newbg=enteractivities.style.backgroundColor
     newactivities.style.backgroundColor=newbg
     newactivities.innerHTML=enteractivities.value
    mainbox.appendChild(newactivities)
     enteractivities.style.backgroundColor='#fff'
    enteractivities.value=''
     
    newactivities.addEventListener('click',function(){
    mainbox.removeChild(newactivities)
  
    })

        }
  

}
enteractivities.addEventListener('keydown', function(event){
    if(event.keyCode==13){
        if(enteractivities.value){
      let newactivities=$.createElement('div')
     newactivities.className='boxactivities'
     let newbg=enteractivities.style.backgroundColor
     newactivities.style.backgroundColor=newbg
     newactivities.innerHTML=enteractivities.value
    mainbox.appendChild(newactivities)
     enteractivities.style.backgroundColor='#fff'
    enteractivities.value=''
     
    newactivities.addEventListener('click',function(){
    mainbox.removeChild(newactivities)
  
    })

        }
  
   
   
}
 })  
function remove(){
    enteractivities.value=''
    enteractivities.style.backgroundColor='#fff'
}

