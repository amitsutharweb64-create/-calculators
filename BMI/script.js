const W = document.querySelector("#weight")
const H = document.querySelector("#height")
const button = document.querySelector("#btn")
 
 
button.addEventListener("click",()=>{
  let w = Number(W.value);
  let h = Number(H.value) / 100;
  if (!w || !h) {
      document.querySelector("#BMI").innerText = "Please enter valid weight and height!";
      document.querySelector("#Category").innerText = "";
      return;
  }
  let BMI = w / (h * h);
  document.querySelector("#BMI").innerText = ` BMI Value : ${BMI.toFixed(1)}`
  
     let  category = "";

    if (BMI < 18.5) {
        category = "Underweight";

    } else if (BMI >= 18.5 && BMI <= 24.9) {
        category = "Healthy Weight";

    } else if (BMI >= 25 && BMI <= 29.9) {
        category = "Overweight";

    } else {
        category = "Obese";
    }

    console.log(category)
     document.querySelector("#Category").innerText = ` Category :  ${category}`
})
