function Gettable(num=2){
    let res = '<ul>\n'
      for(let i=1; i<11; i++){
        res +='<li>'+num+'x'+i+'='+(num*i)+'</li>\n'
      }
        res += '</ul>'
        return res
}

const btn=document.getElementById('btn')
btn.addEventListener('click', printtable)

function printtable(){
    let num_el = document.getElementById('ui')
    let op_el = document.getElementById('output')
    let num = Number(num_el.value)
    let result = Gettable(num)
    op_el.innerHTML = result
}
