/* 
Shenar Wright
2401552
Friday 12PM
Web Programming (CIT2011)
*/

/* Objects */
function Item(name,price,src)
{
    this.name = name;
    this.price = price;
    this.src = src;
    this.quantity = 1;
}

function Account(email, password)
{
    this.email = email;
    this.password = password;
}

var cart = []
var Accounts = []
var errors = []

function getProductData()
{
    let url = window.location.origin + '/products.json';
    console.log(url);
    fetch(url)
    .then(responce => responce.json())
    .then(data => {
        console.log(data);
        displayProducts(data);
    });
}

function displayProducts(productData)
{
    let productList = document.getElementsByClassName('products-list')[0];

    if(Array.isArray(productData))
    {
        for(const item of productData)
        {
            let product = document.createElement('div');
            product.classList.add('product');

            let img = document.createElement('img');
            img.src = item.src;
            img.style.height = '300px';
            
            let p = document.createElement('p');
            p.textContent = item.name;

            let span = document.createElement('span');
            span.textContent = '$' + item.price;

            let button = document.createElement('button');
            button.classList.add('add-to-cart-button');
            button.textContent = 'Add to Cart';
            button.addEventListener('click',(e)=>{
                addToCart(new Item(item.name,item.price,item.src));
            });

            product.appendChild(img);
            product.appendChild(p);
            product.appendChild(span);
            product.appendChild(button);

            productList.appendChild(product);
        }
    }
    else{
        console.log('Its not an array');
    }
}

function displayCart()
{
    let cartGrid = document.getElementsByClassName('cart-grid')[0];
    let cartCardTemplate = document.getElementById('cart-template');

    console.log(cartGrid);
    console.log(cartCardTemplate);

    if(Array.isArray(cart))
    {
        for(const item of cart)
        {
            cartCard = cartCardTemplate.cloneNode(true);
            cartCard.style.display = 'flex';
            cartCard.id = null;

            let img = cartCard.getElementsByTagName('img')[0];
            img.src = item.src;

            let p = cartCard.getElementsByTagName('p')[0];
            p.textContent = item.name;

            let span = cartCard.getElementsByTagName('span')[0];
            span.textContent = '$' + item.price;

            let input = cartCard.getElementsByTagName('input')[0];
            input.value = item.quantity;
            input.addEventListener('input',(e)=>{
                updateCartItem(item.name,input.value);
            });

            let button = cartCard.getElementsByTagName('button')[0];
            button.addEventListener('click',(e)=>{
                removeFromCart(item.name);

                //Old way that refreshes page
                //window.location.href += '';

                //Clears the grid
                cartGrid.innerHTML = '';
                //puts back the template
                cartGrid.appendChild(cartCardTemplate);

                //rebuild the cart
                displayCart();
            });

            cartGrid.appendChild(cartCard);
        }
    }
}

function displayCheckout()
{
    let subTotal = document.getElementById('subtotal');
    let tax = document.getElementById('tax');
    let total = document.getElementById('total');
    let subTotalFloat = 0;
    let taxFloat = 0;

    let checkoutSummary = document.getElementsByClassName('checkout-summary')[0];
    console.log(checkoutSummary);
    let checkoutSummaryRowTemplate = document.getElementById('template');

    if(Array.isArray(cart))
    {
        for(const item of cart)
        {
            subTotalFloat += (item.price * item.quantity);

            let checkoutSummaryRow = checkoutSummaryRowTemplate.cloneNode(true);
            checkoutSummaryRow.style.display = 'grid';

            let name = checkoutSummaryRow.getElementsByTagName('span')[0];
            name.textContent = item.name;

            let quantity = checkoutSummaryRow.getElementsByTagName('span')[1];
            quantity.textContent = item.quantity;

            let price = checkoutSummaryRow.getElementsByTagName('span')[2];
            price.textContent = '$' + item.price.toLocaleString('en-US',{
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            checkoutSummary.appendChild(checkoutSummaryRow);
        }
    }

    taxFloat = subTotalFloat * 0.15;

    subTotal.textContent = '$' + subTotalFloat.toLocaleString('en-US',{
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    tax.textContent = '$' + taxFloat.toLocaleString('en-US',{
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    total.textContent = '$' + (subTotalFloat + taxFloat).toLocaleString('en-US',{
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function loadCart()
{
    cart = JSON.parse(localStorage.getItem('cart'));

    if(cart === null)
    {
        cart = []
    }
}

function removeFromCart(itemName)
{
    console.log('Function called');
    if(Array.isArray(cart))
    {
        var i = 0;
        for(let item of cart)
        {
            if(item.name === itemName)
            {
               cart.splice(i,1);
            }
            i++;
        }
    }
    saveCart();
}

function saveCart()
{
    let cartString = JSON.stringify(cart);

    localStorage.setItem('cart',cartString);
}

function addToCart(itemData)
{
    if(Array.isArray(cart))
        {
            let found = false;
            for(let item of cart)
                {
                    if(item.name === itemData.name)
            {
                item.quantity += 1;
                found = true;
            }
        }

        if(!found)
            cart.push(itemData);
    }
    else{
        console.log('cart is empty');
    }
    console.log('addToCart', cart);
    saveCart();
}

function updateCartItem(itemName, newQuantity)
{
    console.log('item updated');
    if(Array.isArray(cart))
    {
        
        for(let item of cart)
        {
            if(item.name === itemName)
            {
                item.quantity = newQuantity;
            }
        }
    }
    saveCart();
}

function emptyCart()
{
    cart = []
    saveCart();
}

//Login and Signup Validation
function validateUser(){
    const form = document.getElementById('form')
    form.addEventListener('submit', (e) => {
        //e.preventDefault()
        e.preventDefault()
        const firstname_input = document.getElementById('firstname-input')
        const lastname_input = document.getElementById('lastname-input')
        const email_input = document.getElementById('email-input')
        const password_input = document.getElementById('password-input')
        const repeat_password_input = document.getElementById('repeat-password-input')
        const error_message = document.getElementById('error-message')

        if(firstname_input){
            //If there is a firstname input then we are im the signup
            getSignupFormErrors(firstname_input.value, lastname_input.value, email_input.value, password_input.value, repeat_password_input.value)
        }
        else{
            //If we don't have a firstname input then we are in the login
            getLoginFormErrors(email_input.value, password_input.value)
        }

        console.log(errors)
        if(errors.length > 0){
            //If there are any errors the submission of the form will be prevented
            error_message.innerText = errors.join(". ")
        }
        else
        {
            //Create Account
            if(firstname_input)
            {
                let newAccount = new Account(email_input.value,password_input.value);
                console.log(email_input.value, password_input.value)

                Accounts.push(newAccount);
                saveAccounts();
                console.log(Accounts);
                alert('Successfully Signedup')
                window.location.href = 'login.html'
            }
            else
            {
                // Login
                console.log(Accounts);
                let found = false
                for(const item of Accounts)
                {
                    if(item.email === email_input.value && item.password === password_input.value)
                    {
                        found = true
                        setLoggedIn('true')
                        window.location.href = 'index.html'
                        alert('Successfully Logged In')
                        break
                    }
                }
    
                if(!found)
                {
                    errors.push('Email or Password Incorrect')
                    error_message.textContent = errors.join(". ")
                    
                }    
            }
        }
        errors = []
    })

    const firstname_input = document.getElementById('firstname-input')
    const lastname_input = document.getElementById('lastname-input')
    const email_input = document.getElementById('email-input')
    const password_input = document.getElementById('password-input')
    const repeat_password_input = document.getElementById('repeat-password-input')
    const error_message = document.getElementById('error-message')
    
    const allInputs = [firstname_input, lastname_input, email_input, password_input, repeat_password_input].filter(input => input != null)

    allInputs.forEach(input => {
        input.addEventListener('input', () => {
            if(input.parentElement.classList.contains('incorrect')){
                input.parentElement.classList.remove('incorrect')
                error_message.innerText = ''
            }
        })
    })
}
function getSignupFormErrors(firstname, lastname, email, password, repeatPassword){
    console.log('get Signup Errors')

    const firstname_input = document.getElementById('firstname-input')
    const lastname_input = document.getElementById('lastname-input')
    const email_input = document.getElementById('email-input')
    const password_input = document.getElementById('password-input')
    const repeat_password_input = document.getElementById('repeat-password-input')
    const error_message = document.getElementById('error-message')
    

    if(firstname === '' || firstname == null){
        errors.push('Firstname is required')
        firstname_input.parentElement.classList.add('incorrect')
    }
    if(lastname === '' || lastname == null){
        errors.push('Lastname is required')
        lastname_input.parentElement.classList.add('incorrect')
    }
    if(email === '' || email == null){
        errors.push('Email is required')
        email_input.parentElement.classList.add('incorrect')
    }
    if(password === '' || password == null){
        errors.push('Password is required')
        password_input.parentElement.classList.add('incorrect')
    }
    if(password.length < 8){
        errors.push('Password must have atleast 8 characters')
        password_input.parentElement.classList.add('incorrect')
    }
    if(password !== repeatPassword){
        errors.push('Password does not match repeated password')
        password.parentElement.classList.add('incorrect')
        repeat_password_input.parentElement.classList.add('incorrect')
    }

    return errors;
}

function getLoginFormErrors(email, password){
    console.log('getlogin Errors')
    const email_input = document.getElementById('email-input')
    const password_input = document.getElementById('password-input')

    if(email === '' || email === null){
        errors.push('Email is required')
        email_input.parentElement.classList.add('incorrect')
    }
    if(password === '' || password === null){
        errors.push('Password is required')
        password_input.parentElement.classList.add('incorrect')
    }
}

function logOut()
{
    setLoggedIn('false')
    window.location.href = 'login.html'
}

function loadAccounts()
{
    Accounts = JSON.parse(localStorage.getItem('accounts'))

    if(Accounts === null)
        Accounts = []
}

function saveAccounts()
{
    let AccountsString = JSON.stringify(Accounts)

    if(AccountsString === null)
        AccountsString = ''

    localStorage.setItem('accounts',AccountsString)
}

function checkAuthorization()
{
    console.log('check Authorization')
    let isLoggedIn = localStorage.getItem('logged-in');

    if((isLoggedIn === 'false' || isLoggedIn === null) &&
        (document.title !== 'Login' && document.title !== 'Signup'))
        {
            window.location.href = 'login.html'
        }
}

function setLoggedIn(logIn)
{
    localStorage.setItem('logged-in',logIn);
}

loadAccounts();
checkAuthorization();
loadCart();

if(document.title !== 'Login' && document.title !== 'Signup')
{
    let logoutBtn = document.getElementById('logoutid');
    logoutBtn.onclick = logOut
}

if(document.title === 'Login' || document.title === 'Signup')
    validateUser();

if(document.title === 'Shenar\'s Boot Store')
    getProductData();

if(document.title === 'Cart')
    displayCart();

if(document.title === 'Checkout')
{
    displayCheckout();

    let paymentMethod = document.getElementById('payment-method');
    console.log(paymentMethod);
    paymentMethod.addEventListener('input',(e) =>{
        let cardFields = document.getElementById('card-fields');
        if(paymentMethod.value === 'card')
            cardFields.style.display = 'block';
        else
            cardFields.style.display = 'none';
    });
}