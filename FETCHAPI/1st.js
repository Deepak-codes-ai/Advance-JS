
let categoriesListElement = document.querySelector("aside ul")
let productsElem = document.querySelector(".cardRow")

let getProduct = async (catSlug = '') => {

  let apiUrl;
  if (catSlug == '') {
    apiUrl = `https://dummyjson.com/products`
  }
  else {
    apiUrl = `https://dummyjson.com/products/category/${catSlug}`
  }
  fetch(apiUrl)
    .then((res) => res.json())
    .then((finalres) => {
      let { products } = finalres
      let productList = ''

      products.forEach((obj, indx) => {
        productList += ` <div class="items">
            <img src="${obj.thumbnail}"
              alt="${obj.title}">
            <div class="priceCart">
              <b>Rs ${obj.price}</b>
            </div>
            <h3>${obj.title}</h3>
          </div>`
      })
      productsElem.innerHTML = productList
    }).catch((err) => {
      console.log(err);
    })
}
getProduct()


let getProductCategories = async () => {

  fetch(`https://dummyjson.com/products/categories`)
    .then((res) => res.json())
    .then((finalres) => {

      let catList = ''

      finalres.forEach(element => {
        catList += `<li data-slug='${element.slug}'>${element.name}</li>`
      });

      categoriesListElement.innerHTML = catList
    })
}

categoriesListElement.addEventListener('click', (e) => {
  if (e.target.tagName == 'LI') {
    let currentSlug = e.target.getAttribute('data-slug')
    getProduct(currentSlug)
  }
})
getProductCategories()