var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "sec-1-1",
  "level": "1",
  "url": "sec-1-1.html",
  "type": "Section",
  "number": "1.1",
  "title": "Polynomials in two variables and their support",
  "body": " Polynomials in two variables and their support  Polynomials in two variables over a field are expressions of the form   For example:   The support of a polynomial is defined as:    \/\/width=\"400px\" height=\"300px\" Support of P   The algebra has basis .   on elements of the basis, and then extended by bilinearity to arbitrary polynomials. If one of or is a monomial, then the support of the product is the sum of the supports. Here we define the sum and the difference of two subsets and of , by   respectively. For example, if   "
},
{
  "id": "sec-1-1-6",
  "level": "2",
  "url": "sec-1-1.html#sec-1-1-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "support "
},
{
  "id": "fig-1-2",
  "level": "2",
  "url": "sec-1-1.html#fig-1-2",
  "type": "Figure",
  "number": "1.1.1",
  "title": "",
  "body": " \/\/width=\"400px\" height=\"300px\" Support of P  "
},
{
  "id": "sec-1-1-11",
  "level": "2",
  "url": "sec-1-1.html#sec-1-1-11",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "sum difference "
},
{
  "id": "sec-1-2",
  "level": "1",
  "url": "sec-1-2.html",
  "type": "Section",
  "number": "1.2",
  "title": "The Jacobian determinant and its support",
  "body": " The Jacobian determinant and its support  Content...  "
},
{
  "id": "sec-1-3",
  "level": "1",
  "url": "sec-1-3.html",
  "type": "Section",
  "number": "1.3",
  "title": "Plane Jacobian conjecture and small examples",
  "body": " Plane Jacobian conjecture and small examples  Content...  "
},
{
  "id": "sec-1-4",
  "level": "1",
  "url": "sec-1-4.html",
  "type": "Section",
  "number": "1.4",
  "title": "Directions, leading terms, starting points and end points",
  "body": " Directions, leading terms, starting points and end points   Valuaciones para polinomios  ...    Valuaciones para polinomios  ...    Valuaciones para polinomios  ...    Valuaciones para polinomios  ...    Valuaciones para polinomios  ...   "
},
{
  "id": "defino1",
  "level": "2",
  "url": "sec-1-4.html#defino1",
  "type": "Definition",
  "number": "1.4.1",
  "title": "Valuaciones para polinomios.",
  "body": " Valuaciones para polinomios  ...  "
},
{
  "id": "defino2",
  "level": "2",
  "url": "sec-1-4.html#defino2",
  "type": "Definition",
  "number": "1.4.2",
  "title": "Valuaciones para polinomios.",
  "body": " Valuaciones para polinomios  ...  "
},
{
  "id": "defino3",
  "level": "2",
  "url": "sec-1-4.html#defino3",
  "type": "Definition",
  "number": "1.4.3",
  "title": "Valuaciones para polinomios.",
  "body": " Valuaciones para polinomios  ...  "
},
{
  "id": "defino4",
  "level": "2",
  "url": "sec-1-4.html#defino4",
  "type": "Definition",
  "number": "1.4.4",
  "title": "Valuaciones para polinomios.",
  "body": " Valuaciones para polinomios  ...  "
},
{
  "id": "defino5",
  "level": "2",
  "url": "sec-1-4.html#defino5",
  "type": "Definition",
  "number": "1.4.5",
  "title": "Valuaciones para polinomios.",
  "body": " Valuaciones para polinomios  ...  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
