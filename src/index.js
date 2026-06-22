import "./style.css";
import simsek from "../asset/resource/simsek.jpg";
import ContactPage from "./contact";
import MenuPage from "./menu";
import HomePage from "./home";

const content = document.querySelector("#content")
const menuButton = document.querySelector("#menu-btn")
const homeButton = document.querySelector("#home-btn")
const contactButton = document.querySelector("#contact-btn")

menuButton.addEventListener('click', () => {
  const page = MenuPage()
  content.replaceChildren(page)
})

homeButton.addEventListener('click', () => {
  const page = HomePage()
  content.replaceChildren(page)
})

contactButton.addEventListener('click', () => {
  const page = ContactPage()
  content.replaceChildren(page)
})
