function kalkulator(a, op, b) {
  let hasil;

  switch(op) {
    case "+":
      hasil = a + b;
      break;
    case "-":
      hasil = a - b;
      break;
    case "*":
      hasil = a * b;
      break;
    case "/":
      if (b === 0) {
        return "Error: Tidak bisa membagi dengan angka 0!";
      }
      hasil = a / b;
      break;
    default:
      return "Operator tidak valid!";
  }

  return hasil;
}

console.log("=== Demo Kalkulator Backend ===");

console.log(kalkulator(10, "+", 5)); 
console.log(kalkulator(20, "-", 8)); 
console.log(kalkulator(4, "*", 6)); 
console.log(kalkulator(15, "/", 3)); 
console.log(kalkulator(10, "/", 0)); 