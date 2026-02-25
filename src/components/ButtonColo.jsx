

export default function ButtonColo() {


const btn = document.getElementById('myButton')
const txt = ['Mode Manuel', 'Mode Temporis']
let bool = 1

if (btn) {
  btn.addEventListener('click', function () {
    btn.classList.toggle('btn_s2')

    if (bool === 1) {
      btn.value = txt[1]
      bool = 0
    } else {
      btn.value = txt[0]
      bool = 1
    }
  })
}



  return (
    <div>
     
      {/* <button id='myButton' className='btn'>
        Mode Manuel
      </button> */}
      <div className='color'>
        ButtonColorisé
        <input
          type='button'
          value='Mode Manuel'
          className='myButton btn_s1'
          id='myButton'
        />
      </div>
    </div>
  )
}
