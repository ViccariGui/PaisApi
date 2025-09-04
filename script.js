async function buscarPais() {
  const country = document.getElementById("countryInput").value.trim();
  const resultDiv = document.getElementById("result");
  const countriesList = document.getElementById("countriesList");
  countriesList.innerHTML = ""; // limpar lista de continentes

  if (!country) {
    resultDiv.innerHTML = "<p style='color:red'>Digite o nome de um país.</p>";
    return;
  }

  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${country}?fullText=true`);
    if (!response.ok) throw new Error("País não encontrado");

    const data = await response.json();
    const pais = data[0];

    resultDiv.innerHTML = `
      <h2>${pais.name.official}</h2>
      <p><strong>Capital:</strong> ${pais.capital ? pais.capital[0] : "Não informado"}</p>
      <p><strong>População:</strong> ${pais.population.toLocaleString("pt-BR")}</p>
      <p><strong>Idiomas:</strong> ${Object.values(pais.languages).join(", ")}</p>
      <img src="${pais.flags.png}" alt="Bandeira de ${pais.name.common}">
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p style="color:red">${error.message}</p>`;
  }
}

async function buscarContinente() {
  const continent = document.getElementById("continentSelect").value;
  const resultDiv = document.getElementById("result");
  const countriesList = document.getElementById("countriesList");
  resultDiv.innerHTML = ""; // limpar resultado de país único

  if (!continent) {
    countriesList.innerHTML = "<p style='color:red'>Selecione um continente.</p>";
    return;
  }

  try {
    const response = await fetch(`https://restcountries.com/v3.1/region/${continent}`);
    const data = await response.json();

    countriesList.innerHTML = `<h2>Países da região: ${continent.toUpperCase()}</h2>`;
    data.forEach(pais => {
      countriesList.innerHTML += `
        <div class="country-card">
          <p>${pais.name.common}</p>
          <img src="${pais.flags.png}" alt="Bandeira de ${pais.name.common}">
        </div>
      `;
    });
  } catch (error) {
    countriesList.innerHTML = `<p style="color:red">Erro ao buscar países.</p>`;
  }
}
