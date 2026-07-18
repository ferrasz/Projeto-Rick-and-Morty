const container = document.getElementById("container")

fetch("https://rickandmortyapi.com/api/character")
    .then(res=> res.json())
    .then(data=> {
        console.log(data.results[0])
        console.log(data.results[0].image)
        console.log(data.results[0].nome)
        console.log(data.results[0].species)
        console.log(data.results[0].status)
        console.log(data.results[0].origin.name)

        data.results.forEach(elemento => {
            const card = document.createElement("div")
            card.className = "card"
            card.innerHTML = `
                <img id="personagem" src="${elemento.image}" alt="">
            
                <h3>${elemento.name}</h3>

                <div class="container-info-character">

                    <div class="info-character">
                        <img src="./images/icone_alien.svg" alt="">
                        <span>${elemento.status}</span>                
                    </div>
                    <div class="info-character">
                        <img src="./images/icone-linha.svg" alt="">
                        <span>${elemento.status}</span>                
                    </div>
                    <div class="info-character">
                        <img src="./images/icone-planeta.svg" alt="">
                        <span>${elemento.origin.name}</span>                
                    </div>

                </div>            
            `

            container.appendChild(card)
        });
    })
