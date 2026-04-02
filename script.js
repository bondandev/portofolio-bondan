const tombol= document.getElementById("tombol-dark")

tombol.addEventListener("click", ()=> {
    document.body.classList.toggle("dark")

    if (document.body.classList.contains ("dark")) {
        tombol.textContent = "☀️ Light Mode"
    } else {
        tombol.textContent ="🌙 Dark Mode"
    }
})
