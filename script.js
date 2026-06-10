fetch("products.json")
  .then(res => res.json())
  .then(data => {
    const grid = document.getElementById("productsGrid");

    data.forEach(product => {
      const div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <img src="${product.image}" width="100%">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
      `;

      grid.appendChild(div);
    });
  });