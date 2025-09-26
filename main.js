var product = {
    item001: {
        name: "Classic Bouquet",
        price: 200,
        quantity: 0,
    },
};


var addtoCart = document.getElementById("item1Add");

addtoCart.addEventListener("click", function () {

    alert(product.item001.name + " added to cart!");
})

alert("Hello");