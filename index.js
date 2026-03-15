function multiplesOf3Or5(number) {
    let contador = 0;
    let sum = 0;
    while (contador <= number) {
      if (contador % 3 == 0 || contador % 5 == 0) {
        sum = sum + contador;
    }
    contador++;
    }
    return sum;
  }
  
  multiplesOf3Or5(1000);