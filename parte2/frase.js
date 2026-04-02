// take all the 3 phrases
// phrase1, phrase2, phrase3
const phrases = document.querySelectorAll(".parole i")

//start with the first one
let index = 0

const wordRotate = function () {
  // first one
  const current = phrases[index]

  //goes down and exit
  current.classList.remove("active")
  current.classList.add("exit")
  // next one
  index++
  // loop
  if (index === phrases.length) {
    index = 0
  }

  const next = phrases[index]

  // comes in from up
  next.classList.remove("exit")
  next.classList.add("active")
}
wordRotate()
//interval every 2 seconds
setInterval(wordRotate, 2000)
