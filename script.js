function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function createPokemonCard(pokemonData) {
    const line = document.createElement("li");
    line.classList.add("card-pokemon");

    const imagePokemon = document.createElement("img");
    imagePokemon.width = 200;
    imagePokemon.height = 200;
    imagePokemon.src = pokemonData.sprites.other['home'].front_default;

    const namePokemon = document.createElement("p");
    namePokemon.classList.add("poke-name");
    namePokemon.innerHTML = capitalize(pokemonData.name);

    const typesContainer = document.createElement("div");
    typesContainer.classList.add("types-container");

    pokemonData.types.forEach(typeInfo => {
        const typeSpan = document.createElement("span");
        const typeName = typeInfo.type.name;
        typeSpan.innerHTML = capitalize(typeName);
        typeSpan.classList.add("type-badge", typeName);
        typesContainer.appendChild(typeSpan);
    });

    line.appendChild(imagePokemon);
    line.appendChild(namePokemon);
    line.appendChild(typesContainer);

    return line;
}

async function loadPokemonList() {
    const listPokemon = document.getElementById("poke-list");
    
    try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?offset=0&limit=151");
        const data = await response.json();
        const pokemonPromises = data.results.map(pokemon => fetch(pokemon.url).then(res => res.json()));
        const allPokemonData = await Promise.all(pokemonPromises);

        allPokemonData.forEach(pokemonData => {
            const card = createPokemonCard(pokemonData);
            listPokemon.appendChild(card);
        });

        console.log("Todos os Pokémon foram carregados na ordem correta!");

    } catch (error) {
        console.error("Erro ao carregar os Pokémon:", error);
    }
}