const pizzas = document.querySelectorAll('.pizza');

pizzas.forEach(pizza => {
  pizza.addEventListener('click', () => {

    
    pizzas.forEach(p => p.classList.remove('active'));

    
    pizza.classList.add('active');

  });
});