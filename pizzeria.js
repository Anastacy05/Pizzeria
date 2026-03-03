const pizzas = [
  {
    name: 'pepperoni',
    title: 'Classic Pepperoni Pizza',
    description: 'A timeless favorite with crispy pepperoni, mozzarella, and a rich tomato base. Perfectly baked with a hint of spice and irresistible flavor in every slice.',
    image: 'images/pizza1.png',
    ingredients: 'images/pizza1-1.png'
  },
  {
    name: 'spinach',
    title: 'Savory Spinach Pizza',
    description: 'Fresh spinach layered over a rich tomato base, topped with creamy mozarella and herbs for a wholesome, earthy flavor in every single one bite you will taste.',
    image: 'images/pizza2.png',
    ingredients: 'images/pizza2-1.png'
  },
  {
    name: 'paneer',
    title: 'Paneer Tikka Pizza',
    description: 'Smoky marinated paneer cubes baked with onions, peppers, and melted cheese on a spiced tomato base. A bold fusion of Indian flavors and classic goodness.',
    image: 'images/pizza3.png',
    ingredients: 'images/pizza3-1.png'
  },
  {
    name: 'margherita',
    title: 'Classic Margherita Pizza',
    description: 'Fresh mozzarella, vibrant tomato sauce, and aromatic basil on a perfectly baked crust. A timeless classic that captures the essence of original Italian pizza.',
    image: 'images/pizza4.png',
    ingredients: 'images/pizza4-1.png'
  },
  {
    name: 'veggie',
    title: 'Veggie Delight Pizza',
    description: 'A colourful medley of fresh vegetables layered over a rich tomato base, topped with melted cheese and herbs. A wholesome, flavorful bite in every slice.',
    image: 'images/pizza5.png',
    ingredients: 'images/pizza5-1.png'
  },
  {
    name: 'bbqchicken',
    title: 'Smoky BBQ Chicken Pizza',
    description: 'Tender BBQ chicken pieces with caramelized onions, melted cheese, and smoky sauce on a perfectly baked crust. A bold, savory pizza with a rich bite.',
    image: 'images/pizza6.png',
    ingredients: 'images/pizza6-1.png'
  },
  {
    name: 'hawaiian',
    title: 'Hawaiian Pineapple Pizza',
    description: 'Sweet pineapple chunks paired with savory ham, melted cheese, and a ricj tomato base. A tropical twist that balances sweetness and flavor in every bite.',
    image: 'images/pizza7.png',
    ingredients: 'images/pizza7-1.png'
  }
];

let currentIndex = 0;
const pizzaKeys = Object.keys(pizzas);

function changePizza(newPizza) {
	pizza = pizzas[newPizza];
	
	
	// Animation de sortie
	document.querySelector('.pizza-image').classList.add('rotateout');
	document.querySelectorAll('.ingredient').forEach(f => f.classList.add('slideout'));
	document.querySelectorAll('.fadein').forEach(b => b.classList.add('fadeout'));
	
	setTimeout(() => {
		
		//Changer de pizza
		document.querySelector('.pizza-image').src = pizza.image;
		document.querySelectorAll('.ingredient').forEach(i => i.src = pizza.ingredients);
		document.querySelector('.pizza-title').textContent = pizza.title;
		document.querySelector('.pizza-description').textContent = pizza.description;
		
		// Animation d'entrée
		document.querySelector('.pizza-image').classList.remove('rotateout');
		document.querySelector('.pizza-image').classList.add('rotatein');
		document.querySelectorAll('.ingredient').forEach(f => {
			f.classList.remove('slideout');
			f.classList.add('slidein');
		});
		document.querySelectorAll('.fadein').forEach(f => {
			f.classList.remove('fadeout');
			f.classList.add('fadein');
		});
		
	}, 500);
	
}

document.getElementById('pepperoni').addEventListener('click', () => {
	if (currentIndex != 0) {
		console.log('Changement de pizza : Pepperoni');
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.remove('selected');
		currentIndex = 0;
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.add('selected');
		changePizza(pizzaKeys[currentIndex]);
	}
});

document.getElementById('spinach').addEventListener('click', () => {
	if (currentIndex != 1) {
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.remove('selected');
		console.log('Changement de pizza : Spinach');
		currentIndex = 1;
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.add('selected');
		changePizza(pizzaKeys[currentIndex]);
	}
});

document.getElementById('paneer').addEventListener('click', () => {
	if (currentIndex != 2) {
		console.log('Changement de pizza : Paneer');
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.remove('selected');
		currentIndex = 2;
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.add('selected');
		changePizza(pizzaKeys[currentIndex]);
	}
});

document.getElementById('margherita').addEventListener('click', () => {
	if (currentIndex != 3) {
		console.log('Changement de pizza : Margherita');
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.remove('selected');
		currentIndex = 3;
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.add('selected');
		changePizza(pizzaKeys[currentIndex]);
	}
});

document.getElementById('veggie').addEventListener('click', () => {
	if (currentIndex != 4) {
		console.log('Changement de pizza : Veggie');
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.remove('selected');
		currentIndex = 4;
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.add('selected');
		changePizza(pizzaKeys[currentIndex]);
	}
});

document.getElementById('bbqchicken').addEventListener('click', () => {
	if (currentIndex != 5) {
		console.log('Changement de pizza : BBQ Chicken');
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.remove('selected');
		currentIndex = 5;
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.add('selected');
		changePizza(pizzaKeys[currentIndex]);
	}
});

document.getElementById('hawaiian').addEventListener('click', () => {
	if (currentIndex != 6) {
		console.log('Changement de pizza : Hawaiian');
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.remove('selected');
		currentIndex = 6;
		document.getElementById(pizzas[pizzaKeys[currentIndex]].name).classList.add('selected');
		changePizza(pizzaKeys[currentIndex]);
	}
});
