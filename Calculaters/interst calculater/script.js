const p = document.querySelector("#principal");
const r = document.querySelector("#rate");
const t = document.querySelector("#time");
const button = document.querySelector("#btn");

button.addEventListener("click", () => {
    const P = Number(p.value);
    const R = Number(r.value);
    const T = Number(t.value);
    const si = (P * R * T) / 100;
    document.querySelector("#interest").innerText = `Interest Amount: ${Math.floor(si)}`;
    document.querySelector("#Time").innerText = `Total Amount: ${Math.floor(si + P)}`;
});



