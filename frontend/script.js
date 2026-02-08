let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = cart.reduce((s,p)=>s+p.price,0);

updateCart();

function addToCart(name, price){
    cart.push({name,price});
    saveCart();
}

function updateCart(){
    let items = document.getElementById("cart-items");
    items.innerHTML = "";
    total = 0;

    cart.forEach(p=>{
        total += p.price;
        let li = document.createElement("li");
        li.textContent = `${p.name} - S/ ${p.price}`;
        items.appendChild(li);
    });

    document.getElementById("cart-total").innerText = total;
    document.getElementById("cart-count").innerText = cart.length;
}

function toggleCart(){
    document.getElementById("cart").classList.toggle("show");
}

function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart));
    updateCart();
}

function clearCart(){
    cart = [];
    saveCart();
}

function checkout(){
    alert("Pago realizado con éxito (simulado)");
    clearCart();
}

async function pagar(){
  const res = await fetch("https://tubackend.onrender.com/api/payments/create",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({
      items: cart.map(p=>({
        title:p.name,
        quantity:1,
        unit_price:p.price
      }))
    })
  });

  const data = await res.json();
  window.location.href = data.init_point;
}
