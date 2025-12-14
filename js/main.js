window.addEventListener("load", () => {
  document.getElementById("Date").focus();
})

function calculate() {

  let dateNow = new Date();

  let inputDate = document.getElementById("Date").value;
  if (!inputDate) return;
  let birthDate = new Date(inputDate);

  if (birthDate > dateNow) {
    Swal.fire({
      title: "Write Invaild Date",
      icon: "error"
    });
    return
  }

  let output = dateNow - birthDate;
  let days = output / (1000 * 60 * 60 * 24);
  let years = days / 365.25;


  let countyears = document.querySelector(".traget");
  countyears.textContent = ` ${Math.floor(years)}`
}


let btn_calc = document.getElementById("calc");
btn_calc.addEventListener("click", calculate);
document.getElementById("Date").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    calculate();
  }
})