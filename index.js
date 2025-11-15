const modes = ["monochrome", "monochrome-dark", "monochrome-light", "analogic", "complement", "analogic-complement", "triad", "quad"];


document.querySelector("#color-form").addEventListener("submit", e => {
    e.preventDefault();
    //get form data

    const formData = new FormData(document.querySelector("#color-form"));
    //get value
    const color = formData.get("color-selector").slice(1);
    const mode = formData.get("color-scheme");

    //get data from API
    const _url = `https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}&count=5`;
    fetch(_url).then(res => res.json()).then(data => {
        // console.log(data.colors)
        render(data.colors)
    });
})

//render
function render(colors) {
    const mainEl = document.querySelector("#color-box");
    const footerEl = document.querySelector("footer");

    mainEl.innerHTML = '';
    footerEl.innerHTML = '';

    colors.forEach(color => {
        //main
        const div = document.createElement("div");
        div.className = "color-item";
        div.style.backgroundColor = color.hex.value;
        mainEl.appendChild(div);

        //footer
        const footerItem = document.createElement("p");
        footerItem.className = "footer-item";
        footerItem.innerText = color.hex.value;
        footerEl.appendChild(footerItem);

    })
}


modes.forEach(mode => {
    document.querySelector("#color-scheme").innerHTML +=
        `<option value="${mode}"> ${mode} </option>`;
});

