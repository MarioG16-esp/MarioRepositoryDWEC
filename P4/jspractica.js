// Fetch the heroes data from the local JSON file

fetch("./data/heroes.json")
  .then((response) => {
  
  // Parse the response body as JSON
    return response.json();
  })
  .then((jsondata) => {
    // Log the data for debugging
    console.log(jsondata);
  // Render a card for each character
    renderCards(jsondata);
  })
  .catch((e) => {
    // Log any error that happens during the request or parsing
    console.log(e);
  });


function renderCards(jsondata) {

  // Container where the cards will be appended
  const container = document.getElementById("characters");

  // Card template
  const plantilla = document.getElementById("plantilla");

  // Loop through the characters
  for (let char of jsondata.data.results) {

    // Clone the template content
    const card = plantilla.content.cloneNode(true);

    // Find the card elements
    const imagen = card.querySelector(".imagen");
    const nombre = card.querySelector(".nombre");
    const descripcion = card.querySelector(".descripcion");

    // Fill in the character data
    imagen.src = `${char.thumbnail.path}.${char.thumbnail.extension}`;
    imagen.alt = char.name;

    nombre.textContent = char.name;
    
    // Use a fallback text if the character has no description
    descripcion.textContent =
      char.description || "No hay descripción disponible.";

    // Add the card to the container
    container.appendChild(card);
  }
}
