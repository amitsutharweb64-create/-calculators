const W = document.querySelector("#weight");
const H = document.querySelector("#height");
const Ageinput = document.querySelector("#age");
const button = document.querySelector("#btn");
const Activity =document.querySelector("#activity")
 
button.addEventListener("click", () => {

    let weight = Number(W.value);
    let height = Number(H.value);
    let age = Number(Ageinput.value);
    let ott = Number(Activity.value)

    let gender = document.querySelector(
        'input[name="gender"]:checked'
    ).value;

    let BMR;

    if (gender === "Male") {

        BMR = 10 * weight + 6.25 * height - 5 * age + 5;

    } else {

        BMR = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    console.log(BMR);

    let Calroie = Math.floor(BMR * ott);
     
    document.querySelector("#calorie").innerText = `Daily Calorie Requrment : ${Calroie}`
});
