let kok = document.querySelector(".kok")
kok.addEventListener("click", function() {
    kok.style.left = "0"
    kok.style.transition = "5s"
})


let sariq = document.querySelector(".sariq")
sariq.addEventListener("click", () => {
    sariq.style.right = "0"
    sariq.style.transition = "5s"
})


let yashil = document.querySelector(".yashil")
yashil.addEventListener("click", () => {
    yashil.style.cssText = "top: -500px;"
    yashil.style.transition = "5s"
})


let qizil = document.querySelector(".qizil")
qizil.addEventListener("click", () => {
    qizil.style.cssText = "bottom: -530px"
    qizil.style.transition = "5s"
})


let qora = document.querySelector(".qora")
qora.addEventListener("click", () => {
    kok.style.left = "auto"
    sariq.style.right = "auto"
    yashil.style.cssText = "auto"
    qizil.style.cssText = "auto"
})
