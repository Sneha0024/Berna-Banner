let animPos = 1
let animUp = true
let mouseX = 0

const animButterfly = () => {
  document.querySelector('#butterfly').classList.remove(`butterfly${animPos}`)
  if (animPos === 1) {
    animUp = true
    animPos++
  } else if (animPos === 3) {
    animUp = false
    animPos--
  } else {
    if (animUp) {
      animPos++
    } else {
      animPos--
    }
  }
  document.querySelector('#butterfly').classList.add(`butterfly${animPos}`)
  setTimeout(() => {
    animButterfly()
  }, Math.floor(Math.random() * (80 - 30 + 1)) + 30)
}
animButterfly()

document.body.addEventListener("mousemove", function(event) {
  const tilted = event.clientX - mouseX
  document.querySelector('#butterfly').style.rotate = (tilted * 10) + "deg"
  document.querySelector('#butterfly').style.left = event.clientX + "px"
  document.querySelector('#butterfly').style.top = event.clientY + "px"
  mouseX = event.clientX
})