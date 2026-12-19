# Sustainable food delivery service - PRO1001 Frontend Essentials Exam
## 1.0 Project Description

#### Project Brief for the Sustainable Food Delivery Webshop: 
A sustainable food delivery service in Norway connects customers with fresh products from local farms. Customers can browse and order groceries online, with deliveries made directly to their homes from partner farms. The service emphasises sustainability and supporting local agriculture. Now, the company wants to enhance their online presence with a new webshop that highlights their commitment to sustainability while making the ordering process easy and intuitive for customers.

#### Task: 
Create an interactive website for the webshop. Implement the design provided in Figma, focusing on responsiveness, accessibility, and performance. 

### 1.1 What it does
The website created for FRAM uses HTML, CSS, JSON and JavaScript to create responsive and interactive solution. This enables customer to navigate through several pages and sections to learn about FRAM, explore products and how they operate. The responsiveness enables all platforms to view their website and will adjust to desktop, tablets and mobile. Customers can also interact with the websites menu, chat, and map.  

### 1.2 what problem it solves
The new website helps FRAM to enhance their online presence with a new webshop that highlights their commitment to sustainability. The problems is solved through a intuitive and responsive design. There is also easy access to information on products and popular products, their partners, order process, and a chatbot that can answer customer questions. 

### 1.3 The individual pages
There are three individual pages in this project which are the landing, product and chatbot page. Each page has been designed according to the provided Figma design. Each page also has common and unique components, states and actions which will be descirbed per page below. 

#### 1.3.1 Common components between the page
* Header: Has the functionality of opening the navigation menu overlay and the FRAM logo as a link to redirect to the landing page. Hover and click event listener on the hamburger icon. Basket has hover effect, but no function. Used on all pages.
* Navigation menu: On pressing the hamburger menu in the header the navigation overly is open and cover 33% on desktop and 100% on mobile, covers full height on both displays. On desktop the menu open from the left side and on mobile form the top. The hamburger menu shifts to an cross icon to indicate close. Cross icon has hover effect and is clickable to close the menu. Has list of options that will redirect and change on hover, which let the customer go to either landing page, products or chatbot. Checkout has no redirect, but has an effect on hover.  Used on all pages.
* Product items: Share common product data and most of the card creation in CSS. The css styling difference is layout and image aspect ratio. Products is filtered through popular to only display popular items on the landing page and all products on the product page. Only used on landing and product page. 
* Footer: Footer includes a form with inputs and a button. Inputs allow a customer to enter a name and an email address with a max length of 100 characters. Both inputs must be filled out to submit the form. Submit button has hover effect that changes color. Only used on landing and product page.

#### 1.3.2 The landing page
The landing page introduces FRAM and is separated into four sections.
The hero section displays the FRAM logo and its slogan. The next section is informational and provide two containers: seasonal selection and ask us about anything. These are functional and will redirect the user to either the product or chatbot page through the buttons. The ask about anything section deviate from the design,  as it was more fitting to redirect the user to the chatbot according to its header. The section explaining "how it works" tells a customer how the order process work and FRAM's circular service. This section also lets the user go to the product page in the first step "order groceries" through a link. The last section "popular produce" displays all the current popular produces and has a carousel on both the desktop and mobile version. The customer can swipe the carousel if the desktop screen is small or on using a mobile. The "add to basket" buttons has no function connected to the basket in the header for this version.     

#### 1.3.3 The product page
The product page has two sections, the assortments and their partnering farms. The assortments sections displays all the products FRAM has to offer. This section has no function as well to add products to the basket, the buttons only provide visual feedback that they are clickable. The partnering farms section integrates a google map through iframe and the location is set to focus on Braastad Gaard, according to the design. The map is usable and selectable when shifting throught the page.

#### 1.3.4 The chat page
The chat page has one main section which are the chat window. This page integrates OpenAI as a chatbot that a customer can interact with. The chatbot always has a standard message and a logo beside it which welcome the customer first. The logo gives the customer a visible clue that this the FRAM chatbot they are talking to. The icon and color of the chatbot will always be different from the customer message in the conversation. The chatbot do not know about FRAM in the current version, but remembers conversation in the current session. The stages of the chatbot cycles between thinking, response or failed. In the thinking state three dots will be shown in the chat to before a response is generated. During thinking the send button is also disabled and changed to an cross icon. If response is successfully generated it will shown in the chat. If a responses failed, a error message will  be shown in the chat.

#### 1.3.5 Lighthouse final* reports
| Desktop     | Performance   | Accessibility | Best Practices | SEO         |
|:------------|:-------------:|:------------:|:-------------:|:-------------:|
| Landing page | 97           | 100          | 100           | 100           |
| Product page | 99           |  98          |  77           | 100           |
| Chat page    | 92           | 100          | 100           | 100           |

| Mobile      | Performance   | Accessibility | Best Practices | SEO         |
|:------------|:-------------:|:------------:|:-------------:|:-------------:|
| Landing page | 78           | 100          | 100           | 100           |
| Product page | 82           |  98          |  77           | 100           |
| Chat page    | 100          | 100          | 100           | 100           |


## 2.0 Setup & Installation

### 2.1 setup/installation required
Describe any necessary setup/installation required, e.g. how to handle OpenAI key, Node if necessary, etc.

## 3.0 How to Run Locally
Explain how to actually run the application, e.g. open index.html directly in your browser, or Node-related commands if necessary.

## 4.0 Folder structure

## 5.0 Known Limitations
Mention any known limitations, like no backend or database, and dependence on internet access for API calls.

## 6.0 Future Improvements
Your own ideas for expanding the solution, anything from UI improvements to extra features.