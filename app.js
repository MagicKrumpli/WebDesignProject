const express = require('express');
const exphbs = require('express-handlebars');

const app = express();

app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'default',
    layoutsDir: 'views/layouts',
    partialsDir: 'views/partials',
  })
);
app.set('view engine', 'hbs');
app.set('views', 'views');
app.use(express.static('public'));

// home page or home route
app.get('/', (req, res) => {
  state = { 'home': true, menu: false, about: false, contact : false }
  head = { 'title': "Home" }
  res.render('home', { state: state, head: head });
  console.log('home')
});

// Menu route
app.get('/menu', (req, res) => {
  state = { 'home': false, menu: true, about: false, contact : false, cart : false, checkout : false }
  head = { 'title': "Menu" }
  res.render('menu', { state: state, head: head });
  console.log('menu')
});
// About route
app.get('/about', (req, res) => {
  state = { 'home': false, menu: false, about: true, contact : false, cart : false, checkout : false }
  head = { 'title': "About" }
  res.render('about', { state: state, head: head });
  console.log('about')
});
// Contact route
app.get('/contact', (req, res) => {
  state = { 'home': false, menu: false, about: false, contact : true, cart : false, checkout : false }
  head = { 'title': "Contact" }
  res.render('contact', { state: state, head: head });
  console.log('contact')
});
// Cart route
app.get('/cart', (req, res) => {
  state = { 'home': false, menu: false, about: false, contact : false, cart : true, checkout : false }
  head = { 'title': "Contact" }
  res.render('cart', { state: state, head: head });
  console.log('cart')
});
// Checkout route
app.get('/checkout', (req, res) => {
  state = { 'home': false, menu: false, about: false, contact : false, cart : false, checkout : true }
  head = { 'title': "Contact" }
  res.render('checkout', { state: state, head: head });
  console.log('checkout')
});

// Start the server
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});